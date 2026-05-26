import { NextResponse } from "next/server";
import OpenAI from "openai";
import { createClient } from "@supabase/supabase-js";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json(
        { success: false, error: "message is required" },
        { status: 400 }
      );
    }

    // =========================
    // LOAD MEMORY
    // =========================
    const { data: memory } = await supabase
      .from("user_memory")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(10);

    // =========================
    // LOAD SKILLS
    // =========================
    const { data: skills } = await supabase
      .from("skills")
      .select("*")
      .order("level", { ascending: false })
      .limit(10);

    const memoryText = (memory || [])
      .map((m) => `- ${m.key}: ${JSON.stringify(m.value)}`)
      .join("\n");

    const skillsText = (skills || [])
      .map((s) => `- ${s.name}: ${s.level}%`)
      .join("\n");

    // =========================
    // AI CALL
    // =========================
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.3,
      messages: [
        {
          role: "system",
          content: `
You are Orion Copilot.

You are a senior FAANG-level AI Career Coach embedded inside a SaaS product.

RULES:
- Use memory + skills to personalize answers
- Be concise and practical
- Focus on career growth
- Give actionable steps
- Never be generic

USER MEMORY:
${memoryText}

USER SKILLS:
${skillsText}
          `.trim(),
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    const reply = response.choices[0].message.content;

    // =========================
    // SAVE MEMORY (lightweight learning)
    // =========================
    await supabase.from("user_memory").insert({
      key: "chat_log",
      value: {
        message,
        reply,
        timestamp: new Date().toISOString(),
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        reply,
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        error: err.message || "Copilot error",
      },
      { status: 500 }
    );
  }
}
