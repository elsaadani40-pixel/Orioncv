export async function routeStep(state: any) {
  const text = state.query.toLowerCase();

  // intelligent routing (simplified but structured)
  let route: "ai" | "tool" | "hybrid" = "ai";

  if (text.includes("skill") || text.includes("update")) {
    route = "tool";
  }

  if (text.includes("analyze") || text.includes("cv")) {
    route = "hybrid";
  }

  return {
    ...state,
    route,
    status: "route",
    logs: [...state.logs, `routed_to_${route}`],
  };
}
