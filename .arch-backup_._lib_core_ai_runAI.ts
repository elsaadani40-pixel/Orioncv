import { openai } from "@/lib/core/ai/client";

export async function runAI(context: any, query: string) {
  const res = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.3,
    messages: [
      {
        role: "system",
        content: `
You are Orion AI.

Return ONLY JSON:
{
  "result": string,
  "insights": string[]
}
        `.trim(),
      },
      {
        role: "user",
        content: `
CONTEXT:
${JSON.stringify(context)}

QUERY:
${query}
        `.trim(),
      },
    ],
  });

  const content = res.choices[0].message.content || "{}";

  try {
    return JSON.parse(content);
  } catch {
    return {
      result: "Invalid AI output",
      insights: [],
    };
  }
}
