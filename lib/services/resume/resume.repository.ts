import { createClient } from "@supabase/supabase-js";
import { Resume } from "./resume.types";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export const ResumeRepository = {
  async create(data: Resume) {
    const { data: result, error } = await supabase
      .from("resumes")
      .insert(data)
      .select()
      .single();

    if (error) throw error;
    return result as Resume;
  },

  async findHistory(user_id: string, limit = 10) {
    const { data, error } = await supabase
      .from("resumes")
      .select("*")
      .eq("user_id", user_id)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data as Resume[];
  },

  async getBest(user_id: string) {
    const { data, error } = await supabase
      .from("resumes")
      .select("*")
      .eq("user_id", user_id)
      .order("score", { ascending: false })
      .limit(1);

    if (error) throw error;
    return data?.[0] || null;
  },
};
