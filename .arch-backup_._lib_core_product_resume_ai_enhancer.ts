import OpenAI from "openai";
import { AIEnhancementInput, AIEnhancedOutput } from "./types";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export class ResumeAIEnhancer {
  async enhance(
    input: AIEnhancementInput
  ): Promise<AIEnhancedOutput> {
    const { resume, analysis } = input;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.3,

      messages: [
        {
          role: "system",
          content: `
You are a world-class career coach AI.

Your job is NOT to analyze or score resumes.

You ONLY:
- improve clarity
- rewrite professionally
- give ATS optimization tips
- enhance career positioning

Return ONLY JSON:

{
  "improvedSummary": "",
  "optimizedSkills": [],
  "atsTips": [],
  "careerAdvice": [],
  "rewrittenProfile": ""
}
          `.trim(),
        },

        {
          role: "user",
          content: `
RESUME:
${JSON.stringify(resume)}

ANALYSIS:
${JSON.stringify(analysis)}
          `.trim(),
        },
      ],
    });

    const content =
      response.choices[0].message.content || "{}";

    return JSON.parse(content);
  }
}
