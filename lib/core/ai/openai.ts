import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function improveResume(resumeText: string) {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are an expert ATS resume optimizer and career coach.",
      },
      {
        role: "user",
        content: `Improve this resume:\n\n${resumeText}`,
      },
    ],
  });

  return response.choices[0].message.content || "";
}
