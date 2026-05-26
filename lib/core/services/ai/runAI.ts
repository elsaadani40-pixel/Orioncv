import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function runAI(context: any, query: string) {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.2,
    messages: [
      {
        role: "system",
        content: `
You are ORION AI ENGINE.

You are a deterministic decision system.

RULES:
- ONLY JSON output
- NO explanation
- NO extra text

OUTPUT:
{
  "summary": "",
  "state": "",
  "insights": [],
  "weaknesses": [],
  "strengths": [],
  "nextAction": "",
  "focus": [],
  "risk": "low|medium|high"
}

CONTEXT:

MEMORY:
${context.memory}

SKILLS:
${context.skills}

HISTORY:
${context.history}
        `.trim(),
      },
      {
        role: "user",
        content: query,
      },
    ],
  });

  return response.choices[0].message.content || "";
}
