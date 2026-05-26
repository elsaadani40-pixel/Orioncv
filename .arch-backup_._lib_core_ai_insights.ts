import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export type ATS = {
  score: number;
  strengths: string[];
  weaknesses: string[];
  missingKeywords: string[];
};

export type AIInsights = {
  level: "Junior" | "Mid" | "Senior" | "Staff";
  summary: string;
  actionPlan: string[];
  risks: string[];
  keywordsStrategy: string;
};

export async function generateInsightsAI(ats: ATS, resumeText: string): Promise<AIInsights> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.4,
    messages: [
      {
        role: "system",
        content: `
You are a senior AI career architect and ATS optimization expert.

Your job:
- Analyze ATS results + resume
- Produce deep structured career intelligence
- Think like a FAANG recruiter + LinkedIn top 1% career coach

Return ONLY valid JSON in this format:
{
  "level": "Junior | Mid | Senior | Staff",
  "summary": "...",
  "actionPlan": ["...", "..."],
  "risks": ["...", "..."],
  "keywordsStrategy": "..."
}
        `.trim(),
      },
      {
        role: "user",
        content: `
RESUME:
${resumeText}

ATS ANALYSIS:
- Score: ${ats.score}
- Strengths: ${ats.strengths.join(", ")}
- Weaknesses: ${ats.weaknesses.join(", ")}
- Missing Keywords: ${ats.missingKeywords.join(", ")}
        `.trim(),
      },
    ],
  });

  const content = response.choices[0].message.content || "{}";

  try {
    return JSON.parse(content) as AIInsights;
  } catch {
    return {
      level: "Junior",
      summary: "Failed to parse AI output",
      actionPlan: [],
      risks: [],
      keywordsStrategy: "",
    };
  }
}
