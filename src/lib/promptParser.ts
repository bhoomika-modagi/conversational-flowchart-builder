import type { FlowEdge, FlowNode, NodeKind } from "@/types/flow";
import { uid } from "./utils";

/**
 * Heuristic, fully client-side prompt -> flowchart parser.
 *
 * This is intentionally dependency-free (no external LLM call) so the app
 * works completely offline out of the box. It segments a natural-language
 * process description into ordered steps, classifies each step as a
 * decision / process / io / security node, and lays the result out as a
 * top-to-bottom flow with Yes/No branches for decision points.
 *
 * Swap-in point for a real LLM: replace the body of `parsePromptToFlow`
 * with a call to your own backend / the Anthropic API and map the
 * response into the same { nodes, edges } shape. See README.md.
 */

const DECISION_WORDS =
  /\b(if|verify|validate|check|authenticate|confirm|ensure|approve|review)\b/i;

const SECURITY_WORDS =
  /\b(encrypt|decrypt|token|oauth|2fa|mfa|password|auth(entication)?|security|key exchange|hash|jwt|ssl|tls)\b/i;

const IO_WORDS =
  /\b(login|log in|register|sign up|signup|input|enter|upload|download|submit|receive|send|select|choose)\b/i;

const START_WORDS = /^(start|begin)\b/i;
const END_WORDS = /\b(end|done|complete|finish|finished)\b/i;

const SPLIT_REGEX =
  /,|;|\bthen\b|\band then\b|\bafter that\b|\bnext\b|\bfollowed by\b|->|→/gi;

function toTitle(s: string): string {
  const cleaned = s
    .replace(/^(the|a|an)\s+/i, "")
    .trim()
    .replace(/\s+/g, " ");
  if (!cleaned) return cleaned;
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

function classify(step: string): NodeKind {
  if (SECURITY_WORDS.test(step)) return "security";
  if (DECISION_WORDS.test(step)) return "decision";
  if (IO_WORDS.test(step)) return "io";
  return "process";
}

interface RawStep {
  text: string;
  kind: NodeKind;
}

function segment(prompt: string): RawStep[] {
  const trimmed = prompt.trim();
  if (!trimmed) return [];

  // Break the prompt into clauses.
  const rawParts = trimmed
    .split(SPLIT_REGEX)
    .map((p) => p.trim())
    .filter(Boolean);

  // Further split very long "X with A and B and C" clauses into sub-steps
  // when they describe multiple features (common in these prompts, e.g.
  // "registration flow with OAuth and email verification").
  const expanded: string[] = [];
  for (const part of rawParts) {
    const withMatch = part.match(/^(.*?)\bwith\b\s+(.*)$/i);
    if (withMatch) {
      const [, head, tail] = withMatch;
      expanded.push(head.trim());
      const subFeatures = tail.split(/\band\b|\+|\//gi).map((s) => s.trim()).filter(Boolean);
      for (const feature of subFeatures) {
        expanded.push(feature);
      }
    } else {
      expanded.push(part);
    }
  }

  const steps: RawStep[] = expanded
    .filter((s) => s.length > 1)
    .map((s) => ({ text: toTitle(s), kind: classify(s) }));

  return steps;
}

const LAYOUT = {
  colWidth: 320,
  rowHeight: 150,
  startX: 400,
  startY: 40,
};

function makeNode(
  label: string,
  kind: NodeKind,
  x: number,
  y: number,
  status: FlowNode["data"]["status"] = "idle",
  description?: string
): FlowNode {
  return {
    id: uid("n"),
    type: kind,
    position: { x, y },
    data: { label, kind, status, description },
  };
}

function makeEdge(
  source: string,
  target: string,
  label?: string,
  variant: "default" | "success" | "fail" = "default"
): FlowEdge {
  return {
    id: uid("e"),
    source,
    target,
    label,
    animated: variant === "fail",
    style: {
      stroke:
        variant === "success"
          ? "#3ddc97"
          : variant === "fail"
          ? "#ff6b7a"
          : "#3a3f4f",
    },
    labelStyle: { fill: "#cbd5e1", fontSize: 11, fontWeight: 600 },
    labelBgStyle: { fill: "#0d0f14", fillOpacity: 0.9 },
  };
}

/**
 * Convert a free-text process description into a laid-out node/edge graph.
 */
export function parsePromptToFlow(prompt: string): {
  nodes: FlowNode[];
  edges: FlowEdge[];
} {
  const steps = segment(prompt);
  const nodes: FlowNode[] = [];
  const edges: FlowEdge[] = [];

  let y = LAYOUT.startY;
  const cx = LAYOUT.startX;

  const startNode = makeNode(
    START_WORDS.test(steps[0]?.text ?? "") ? steps[0].text : "Start",
    "start",
    cx,
    y
  );
  nodes.push(startNode);
  y += LAYOUT.rowHeight;

  let prevId = startNode.id;
  let branchOffset = 0;

  const usableSteps = steps.filter(
    (s) => !START_WORDS.test(s.text) && !END_WORDS.test(s.text)
  );

  if (usableSteps.length === 0) {
    // Fallback: no parseable structure — just wire Start -> Process -> End
    const fallback = makeNode(
      toTitle(prompt) || "Process step",
      "process",
      cx,
      y
    );
    nodes.push(fallback);
    edges.push(makeEdge(prevId, fallback.id));
    prevId = fallback.id;
    y += LAYOUT.rowHeight;
  }

  usableSteps.forEach((step, i) => {
    const node = makeNode(step.text, step.kind, cx + branchOffset, y);
    nodes.push(node);
    edges.push(makeEdge(prevId, node.id));

    if (step.kind === "decision") {
      // Branch: success continues the main line, fail routes to a
      // dedicated "handle failure" node that loops back or terminates.
      const failNode = makeNode(
        `${step.text.split(" ")[0]} failed`,
        "process",
        cx + LAYOUT.colWidth,
        y,
        "fail",
        "Access denied / validation failed — retry or exit."
      );
      nodes.push(failNode);
      edges.push(makeEdge(node.id, failNode.id, "Fail", "fail"));

      const isLast = i === usableSteps.length - 1;
      if (!isLast) {
        // loop the fail branch back to retry this same decision
        edges.push(makeEdge(failNode.id, node.id, "Retry", "fail"));
      }

      prevId = node.id;
      y += LAYOUT.rowHeight;
    } else {
      prevId = node.id;
      y += LAYOUT.rowHeight;
    }
  });

  const endNode = makeNode("End", "end", cx, y);
  nodes.push(endNode);
  edges.push(makeEdge(prevId, endNode.id, undefined, "success"));

  return { nodes, edges };
}

export function summarizeGraph(prompt: string, nodeCount: number, edgeCount: number): string {
  return `Generated ${nodeCount} node${nodeCount === 1 ? "" : "s"} and ${edgeCount} connection${
    edgeCount === 1 ? "" : "s"
  } for "${prompt.length > 60 ? prompt.slice(0, 57) + "…" : prompt}". Click any node on the canvas to edit its label, description or status.`;
}
