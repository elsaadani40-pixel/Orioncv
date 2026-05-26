import { GraphNode } from "../types";

export const RouterNode: GraphNode = {
  name: "router",

  async run(state) {
    const q = state.query.toLowerCase();

    let route = "ai";

    if (q.includes("skill") || q.includes("update")) {
      route = "tool";
    }

    if (q.includes("cv") || q.includes("analyze")) {
      route = "hybrid";
    }

    return {
      ...state,
      route,
      logs: [...state.logs, `route_${route}`],
      next: route === "tool" ? "tool" : "ai",
    };
  },
};
