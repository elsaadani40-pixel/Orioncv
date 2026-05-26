import { GraphNode } from "../types";
import { runTool } from "@/lib/core/tools/runTool";

export const ToolNode: GraphNode = {
  name: "tool",

  async run(state) {
    const result = await runTool(state.query, state.user_id);

    return {
      ...state,
      toolResult: result,
      logs: [...state.logs, "tool_done"],
      next: "output",
    };
  },
};
