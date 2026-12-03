import { toPng, toSvg } from "html-to-image";
import type { FlowEdge, FlowNode, FlowSchemaExport } from "@/types/flow";
import { downloadBlob } from "./utils";

const BG_COLOR = "#0d0f14";

async function getViewportElement(): Promise<HTMLElement | null> {
  return document.querySelector(".react-flow__viewport");
}

export async function exportFlowAsPng(filename = "flowchart.png") {
  const el = await getViewportElement();
  if (!el) throw new Error("Canvas viewport not found");
  const dataUrl = await toPng(el, {
    backgroundColor: BG_COLOR,
    pixelRatio: 2,
    cacheBust: true,
  });
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  downloadBlob(filename, blob);
}

export async function exportFlowAsSvg(filename = "flowchart.svg") {
  const el = await getViewportElement();
  if (!el) throw new Error("Canvas viewport not found");
  const dataUrl = await toSvg(el, {
    backgroundColor: BG_COLOR,
    cacheBust: true,
  });
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  downloadBlob(filename, blob);
}

export function exportFlowAsJson(
  nodes: FlowNode[],
  edges: FlowEdge[],
  filename = "flowchart.json"
) {
  const payload: FlowSchemaExport = {
    version: 1,
    generatedAt: new Date().toISOString(),
    nodes,
    edges,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  downloadBlob(filename, blob);
}
