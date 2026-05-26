import { supabase } from "../db/supabase";

export class MemoryRepository {
  async add(item: any) {
    const { data, error } = await supabase
      .from("user_memory")
      .insert(item);

    if (error) throw error;

    return data;
  }

  async getByUser(user_id: string) {
    const { data, error } = await supabase
      .from("user_memory")
      .select("*")
      .eq("user_id", user_id)
      .order("created_at", { ascending: false });

    if (error) throw error;

    return data;
  }
}
