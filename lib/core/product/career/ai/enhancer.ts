import OpenAI from "openai";
import { CareerPlan } from "../types";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export class CareerAIEnhancer {
  async enhance(plan: CareerPlan) {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.3,

      messages: [
        {
          role: "system",
          content: `
You are a senior FAANG career strategist.

You ONLY:
- refine roadmap explanation
- improve clarity
- give strategic career advice

DO NOT modify structure or roadmap.

Return ONLY JSON:
{
  "summary": "",
  "strategicAdvice": [],
  "interviewPreparation": []
}
          `.trim(),
        },
        {
          role: "user",
          content: JSON.stringify(plan),
        },
      ],
    });

    return JSON.parse(
      response.choices[0].message.content || "{}"
    );
  }
}
