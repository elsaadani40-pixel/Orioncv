import { NextResponse } from "next/server";
import { Orchestrator } from "@/lib/core/orchestrator/orchestrator";
import { getUser } from "@/lib/core/auth/getUser";

const orchestrator = new Orchestrator();

export async function POST(req: Request) {
  try {
    // =========================
    // AUTH CHECK
    // =========================
    const user = await getUser(req);

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const body = await req.json();

    const {
      resumeText,
      job,
      experienceLevel,
    } = body;

    if (!resumeText) {
      return NextResponse.json(
        {
          success: false,
          error: "resumeText required",
        },
        { status: 400 }
      );
    }

    // =========================
    // EXECUTION (USER ISOLATED)
    // =========================
    const result = await orchestrator.run({
      user_id: user.id,
      resumeText,
      job,
      experienceLevel: experienceLevel || "junior",
    });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        error: err.message,
      },
      { status: 500 }
    );
  }
}
