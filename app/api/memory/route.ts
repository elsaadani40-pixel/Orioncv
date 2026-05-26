import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const { key, value } = await req.json();

    if (!key || value === undefined) {
      return NextResponse.json(
        { success: false, error: "key and value required" },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServer();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access" },
        { status: 401 }
      );
    }

    const secureUserId = user.id;

    const { data: existing } = await supabase
      .from("user_memory")
      .select("*")
      .eq("user_id", secureUserId)
      .eq("key", key)
      .maybeSingle();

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
      return NextResponse.json({ success: true, data });
    }

    const { data, error } = await supabase
      .from("user_memory")
      .insert({
        key,
        value,
        user_id: secureUserId,
      })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, data });
  } catch (err: any) {
    console.error("[SECURE_MEMORY_POST_ERROR]", err);
    return NextResponse.json(
      { success: false, error: err.message || "Internal server error" },
      { status: 500 }
    );
  }
}
