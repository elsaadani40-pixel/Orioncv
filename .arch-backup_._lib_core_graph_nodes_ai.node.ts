import { GraphNode } from "../types";
import { runAI } from "@/lib/core/ai/runAI";

export const AiNode: GraphNode = {
  name: "ai",

  async run(state) {
    const result = await runAI(state.context, state.query);

    return {
      ...state,
      aiResult: result,
      logs: [...state.logs, "ai_done"],
      next: "output",
    };
  },
};
