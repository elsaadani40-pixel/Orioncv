import { openai } from "@/lib/core/ai/client";

export async function aiStep(state: any) {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.2,
    messages: [
      {
        role: "system",
        content: `
You are ORION RUNTIME AI.

Return ONLY JSON:
{
  "summary": string,
  "insights": string[],
  "recommendations": string[]
}
        `.trim(),
      },
      {
        role: "user",
        content: `
CONTEXT:
${JSON.stringify(state.context)}

QUERY:
${state.query}
        `.trim(),
      },
    ],
  });

  const raw = response.choices[0].message.content || "{}";

  return {
    ...state,
    aiResult: JSON.parse(raw),
    status: "running",
    logs: [...state.logs, "ai_executed"],
  };
}
