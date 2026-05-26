import { GraphNode } from "../types";
import { buildContext } from "@/lib/core/context/buildContext";

export const ContextNode: GraphNode = {
  name: "context",

  async run(state) {
    const context = await buildContext(state.user_id);

    return {
      ...state,
      context,
      logs: [...state.logs, "context_loaded"],
      next: "router",
    };
  },
};
