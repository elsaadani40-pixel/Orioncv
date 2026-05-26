import { createClient } from "@supabase/supabase-js";
import { Memory } from "./memory.types";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export const MemoryRepository = {
  async findMany(user_id: string, limit = 10) {
    const { data, error } = await supabase
      .from("user_memory")
      .select("*")
      .eq("user_id", user_id)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data as Memory[];
  },

  async findByKey(user_id: string, key: string) {
    const { data, error } = await supabase
      .from("user_memory")
      .select("*")
      .eq("user_id", user_id)
      .eq("key", key);

    if (error) throw error;
    return data as Memory[];
  },

  async create(payload: Memory) {
    const { data, error } = await supabase
      .from("user_memory")
      .insert(payload)
      .select()
      .single();

    if (error) throw error;
    return data as Memory;
  },
};
