import OpenAI from "openai";
import { MatchResult } from "../types";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export class MatchAIEnhancer {
  async enhance(result: MatchResult) {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.3,

      messages: [
        {
          role: "system",
          content: `
You are a career strategist AI.

You ONLY:
- explain job fit clearly
- improve wording
- give strategic advice

DO NOT change score.

Return ONLY JSON:
{
  "humanExplanation": "",
  "careerAdvice": [],
  "interviewFocus": []
}
          `.trim(),
        },

        {
          role: "user",
          content: JSON.stringify(result),
        },
      ],
    });

    return JSON.parse(
      response.choices[0].message.content || "{}"
    );
  }
}
