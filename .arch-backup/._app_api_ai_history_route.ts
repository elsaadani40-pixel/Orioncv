import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

/**
 * Supabase Client (Server-safe for Route Handlers)
 */
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  {
    auth: {
      persistSession: false,
    },
  }
);

/**
 * Standard API Response Type
 */
type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

/**
 * GET /api/ai/history
 * Returns resume score history for analytics
 */
export async function GET(req: NextRequest) {
  try {
    // Optional: future pagination support
    const { searchParams } = new URL(req.url);
    const limit = Number(searchParams.get("limit") || 50);

    if (limit > 200) {
      return NextResponse.json<ApiResponse<null>>(
        {
          success: false,
          error: "Limit too large",
        },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("resumes")
      .select("score, created_at")
      .order("created_at", { ascending: true })
      .limit(limit);

    if (error) {
      console.error("[SUPABASE_HISTORY_ERROR]", error);

      return NextResponse.json<ApiResponse<null>>(
        {
          success: false,
          error: "Failed to fetch history",
        },
        { status: 500 }
      );
    }

    // Transform data for frontend (clean format)
    const formatted = (data || []).map((item) => ({
      score: item.score ?? 0,
      date: item.created_at,
    }));

    return NextResponse.json<ApiResponse<typeof formatted>>(
      {
        success: true,
        data: formatted,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error: any) {
    console.error("[HISTORY_ROUTE_ERROR]", error);

    return NextResponse.json<ApiResponse<null>>(
      {
        success: false,
        error: "Internal server error",
      },
      { status: 500 }
    );
  }
}
