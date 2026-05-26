import { supabase } from "@/lib/core/db/supabase";

export class ResumeRepository {
  async save(user_id: string, data: any) {
    const { data: result, error } = await supabase
      .from("resumes")
      .insert({
        user_id,
        data,
      });

    if (error) throw error;

    return result;
  }

  async getLatest(user_id: string) {
    const { data, error } = await supabase
      .from("resumes")
      .select("*")
      .eq("user_id", user_id)
      .order("created_at", { ascending: false })
      .limit(1);

    if (error) throw error;

    return data?.[0];
  }
}
