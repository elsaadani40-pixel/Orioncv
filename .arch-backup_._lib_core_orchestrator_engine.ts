import { openai } from "@/lib/core/ai/client";
import { buildPrompt } from "@/lib/core/ai/prompt";

export async function runEngine(context: string, query: string) {
  const prompt = buildPrompt(context, query);

  const res = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.2,
    messages: [
      { role: "system", content: prompt.system },
      { role: "user", content: prompt.user },
    ],
  });

  const raw = res.choices[0].message.content || "{}";

  try {
    return JSON.parse(raw);
  } catch {
    return {
      summary: "Parsing error",
      insights: [],
      recommendations: [],
      riskLevel: "high",
      nextAction: "Fix AI output format",
    };
  }
}
