export function buildContext({ memory, skills, history }: any) {
  return {
    memory: (memory || []).slice(0, 5),
    skills: (skills || []).slice(0, 6),
    history: (history || []).slice(0, 3),
  };
}
