import { GraphNode } from "../types";

export const OutputNode: GraphNode = {
  name: "output",

  async run(state) {
    return {
      ...state,
      output: state.aiResult || state.toolResult,
      logs: [...state.logs, "finished"],
      next: undefined,
    };
  },
};
