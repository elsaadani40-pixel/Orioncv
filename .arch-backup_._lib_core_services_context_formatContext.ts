export function formatContext(ctx: any) {
  return {
    memory: (ctx.memory || [])
      .map((m: any) => `${m.key}=${JSON.stringify(m.value)}`)
      .join("\n"),

    skills: (ctx.skills || [])
      .map((s: any) => `${s.name}:${s.level}`)
      .join("\n"),

    history: (ctx.history || [])
      .map((h: any) => `${h.score || 0}`)
      .join("\n"),
  };
}
