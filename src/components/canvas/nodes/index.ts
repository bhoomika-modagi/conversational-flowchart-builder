import { StartEndNode } from "./StartEndNode";
import { ProcessNode } from "./ProcessNode";
import { DecisionNode } from "./DecisionNode";

export const nodeTypes = {
  start: StartEndNode,
  end: StartEndNode,
  process: ProcessNode,
  io: ProcessNode,
  security: ProcessNode,
  decision: DecisionNode,
};
