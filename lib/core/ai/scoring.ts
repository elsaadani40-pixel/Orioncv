export function calculateATSScore(text: string) {
  let score = 60;

  if (text.length > 300) score += 10;
  if (text.includes("experience")) score += 10;
  if (text.includes("skills")) score += 10;
  if (text.includes("projects")) score += 10;

  return Math.min(score, 100);
}
