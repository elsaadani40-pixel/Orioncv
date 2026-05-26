import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

type Skill = {
  name: string;
  level: number;
};

export async function GET() {
  const { data, error } = await supabase
    .from("skills")
    .select("*")
    .order("level", { ascending: false });

  if (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    data,
  });
}

export async function POST(req: Request) {
  try {
    const { skill, action } = await req.json();

    if (!skill) {
      return NextResponse.json(
        { success: false, error: "Skill required" },
        { status: 400 }
      );
    }

    // check if exists
    const { data: existing } = await supabase
      .from("skills")
      .select("*")
      .eq("name", skill)
      .single();

    if (!existing) {
      const { data, error } = await supabase
        .from("skills")
        .insert({
          name: skill,
          level: 10,
        })
        .select()
        .single();

      if (error) throw error;

      return NextResponse.json({
        success: true,
        message: "Skill created",
        data,
      });
    }

    // update logic
    let newLevel = existing.level;

    if (action === "improve") {
      newLevel = Math.min(100, newLevel + 10);
    }

    if (action === "decrease") {
      newLevel = Math.max(0, newLevel - 5);
    }

    const { data, error } = await supabase
      .from("skills")
      .update({ level: newLevel })
      .eq("id", existing.id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        error: err.message || "Server error",
      },
      { status: 500 }
    );
  }
}
