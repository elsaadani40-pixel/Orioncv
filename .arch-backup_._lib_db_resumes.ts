import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function saveResumeAnalysis(data: {
  resumeText: string;
  improvedText: string;
  score: number;
}) {
  return await supabase.from("resumes").insert({
    resume_text: data.resumeText,
    improved_text: data.improvedText,
    score: data.score,
  });
}
