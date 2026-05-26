import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase-server";

export async function GET(req: Request) {
  try {
    // =========================
    // 1. QUERY PARAMS
    // =========================
    const { searchParams } = new URL(req.url);

    const limit = Math.min(
      parseInt(searchParams.get("limit") || "20"),
      50
    );

    const offset = parseInt(searchParams.get("offset") || "0");

    // =========================
    // 2. USER ID (TEMP - WILL BE AUTH LATER)
    // =========================
    const user_id = "demo-user";

    if (!user_id) {
      return NextResponse.json(
        { error: "Missing user_id" },
        { status: 400 }
      );
    }

    // =========================
    // 3. FETCH LOGS
    // =========================
    const { data, error } = await supabaseServer
      .from("usage_logs")
      .select("*")
      .eq("user_id", user_id)
      .order("timestamp", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    // =========================
    // 4. RESPONSE
    // =========================
    return NextResponse.json({
      success: true,
      data: data || [],
      pagination: {
        limit,
        offset,
        next_offset:
          data && data.length === limit ? offset + limit : null,
      },
    });
  } catch (err: any) {
    console.error("LOGS_API_ERROR:", err);

    return NextResponse.json(
      {
        success: false,
        error: err.message || "Server error",
      },
      { status: 500 }
    );
  }
}
