import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

import { buildContext } from "@/lib/core/services/context/buildContext";
import { formatContext } from "@/lib/core/services/context/formatContext";
import { runAI } from "@/lib/core/services/ai/runAI";
import { saveMemory } from "@/lib/core/services/memory/saveMemory";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(req: Request) {
  try {
    const { query } = await req.json();

    if (!query) {
      return NextResponse.json(
        { success: false, error: "query required" },
        { status: 400 }
      );
    }

    // 1. Fetch data
    const [memoryRes, skillsRes, historyRes] = await Promise.all([
      supabase.from("user_memory").select("*").order("created_at", { ascending: false }),
      supabase.from("skills").select("*").order("level", { ascending: false }),
      supabase.from("resumes").select("score"),
    ]);

    // 2. Build context
    const context = buildContext({
      memory: memoryRes.data || [],
      skills: skillsRes.data || [],
      history: historyRes.data || [],
    });

    // 3. Format context
    const formatted = formatContext(context);

    // 4. AI
    const raw = await runAI(formatted, query);

    let parsed;

    try {
      parsed = JSON.parse(raw);
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid AI response", raw },
        { status: 500 }
      );
    }

    // 5. Save memory
    await saveMemory(query, parsed);

    // 6. Return response
    return NextResponse.json({
      success: true,
      data: parsed,
      meta: {
        contextSize: {
          memory: context.memory.length,
          skills: context.skills.length,
          history: context.history.length,
        },
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "system error" },
      { status: 500 }
    );
  }
}
