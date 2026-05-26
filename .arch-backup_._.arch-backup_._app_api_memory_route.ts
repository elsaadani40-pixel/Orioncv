import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// normalize response
function res(success: boolean, data?: any, error?: string, status = 200) {
  return NextResponse.json(
    { success, data, error },
    { status }
  );
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const key = searchParams.get("key");

    let query = supabase
      .from("user_memory")
      .select("*")
      .order("created_at", { ascending: false });

    if (key) {
      query = query.eq("key", key);
    }

    const { data, error } = await query;

    if (error) throw error;

    return res(true, data);
  } catch (err: any) {
    return res(false, null, err.message, 500);
  }
}

export async function POST(req: Request) {
  try {
    const { key, value, user_id } = await req.json();

    if (!key || value === undefined) {
      return res(false, null, "key and value required", 400);
    }

    // check existing memory
    const { data: existing } = await supabase
      .from("user_memory")
      .select("*")
      .eq("key", key)
      .maybeSingle();

    // 🔥 UPSERT LOGIC (important upgrade)
    if (existing) {
      const { data, error } = await supabase
        .from("user_memory")
        .update({
          value,
          created_at: new Date().toISOString(),
        })
        .eq("id", existing.id)
        .select()
        .single();

      if (error) throw error;

      return res(true, data);
    }

    const { data, error } = await supabase
      .from("user_memory")
      .insert({
        key,
        value,
        user_id: user_id || "anonymous",
      })
      .select()
      .single();

    if (error) throw error;

    return res(true, data);
  } catch (err: any) {
    return res(false, null, err.message, 500);
  }
}
