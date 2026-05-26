import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

type RoadmapResponse = {
  currentLevel: string;
  targetLevel: string;
  gapAnalysis: string[];
  roadmap: {
    phase: string;
    duration: string;
    skills: string[];
    actions: string[];
  }[];
  prioritySkills: string[];
};

function safeParse(json: string): RoadmapResponse | null {
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  try {
    const { resume, targetRole } = await req.json();

    if (!resume || !targetRole) {
      return NextResponse.json(
        { error: "Resume and target role required" },
        { status: 400 }
      );
    }

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.4,
      messages: [
        {
          role: "system",
          content: `
You are Orion Career Roadmap AI (enterprise-grade engine).

You are not a chatbot.

You are a structured career planning system used inside a SaaS product.

STRICT RULES:
- Output MUST be valid JSON only
- No markdown
- No explanations
- No extra text

OUTPUT SCHEMA:
{
  "currentLevel": "string",
  "targetLevel": "string",
  "gapAnalysis": ["string"],
  "roadmap": [
    {
      "phase": "string",
      "duration": "string",
      "skills": ["string"],
      "actions": ["string"]
    }
  ],
  "prioritySkills": ["string"]
}

QUALITY RULES:
- Be realistic
- Be structured like a FAANG career coach
- Break roadmap into phases (Foundation → Intermediate → Advanced)
- Focus on skills that increase salary & employability
          `.trim(),
        },
        {
          role: "user",
          content: `
RESUME:
${resume}

TARGET ROLE:
${targetRole}

TASK:
Generate a career transition roadmap from current state to target role.
          `.trim(),
        },
      ],
    });

    const raw = response.choices[0].message.content || "";

    const parsed = safeParse(raw);

    // fallback if AI returns invalid JSON
    if (!parsed) {
      return NextResponse.json(
        {
          error: "AI returned invalid format",
          raw,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: parsed,
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        error: err.message || "Roadmap error",
      },
      { status: 500 }
    );
  }
}
