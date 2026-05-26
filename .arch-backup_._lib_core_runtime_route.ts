export function route(query: string) {
  const q = query.toLowerCase();

  if (q.includes("skill") || q.includes("remember")) {
    return "tool";
  }

  return "ai";
}
