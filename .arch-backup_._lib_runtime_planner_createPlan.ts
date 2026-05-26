export function createPlan(
  query: string
) {
  const q = query.toLowerCase();

  const tasks: string[] = [];

  // deterministic planning
  if (
    q.includes("skill") ||
    q.includes("remember")
  ) {
    tasks.push("tool.execute");
  }

  if (
    q.includes("career") ||
    q.includes("resume") ||
    q.includes("cv") ||
    q.includes("analyze")
  ) {
    tasks.push("ai.reasoning");
  }

  if (tasks.length === 0) {
    tasks.push("ai.reasoning");
  }

  return tasks;
}
