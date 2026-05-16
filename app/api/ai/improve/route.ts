import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const { resumeText } = body;

  if (!resumeText) {
    return NextResponse.json(
      { error: "Resume text is required" },
      { status: 400 }
    );
  }

  // 🧠 Mock AI logic (هنبدله بـ OpenAI لاحقًا)
  const improved = `Improved Professional Version:\n\n${resumeText}\n\n- Optimized for ATS\n- Strong action verbs added\n- Impact-focused rewriting`;

  return NextResponse.json({
    improved,
    score: Math.floor(Math.random() * 30 + 70),
    suggestions: [
      "Add measurable achievements",
      "Use stronger action verbs",
      "Include industry keywords",
    ],
  });
}
