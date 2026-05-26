import { createClient } from "@supabase/supabase-js";
import { Skill } from "./skills.types";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export const SkillsRepository = {
  async findAll(user_id: string) {
    const { data, error } = await supabase
      .from("skills")
      .select("*")
      .eq("user_id", user_id)
      .order("level", { ascending: false });

    if (error) throw error;
    return data as Skill[];
  },

  async create(skill: Skill) {
    const { data, error } = await supabase
      .from("skills")
      .insert(skill)
      .select()
      .single();

    if (error) throw error;
    return data as Skill;
  },

  async updateLevel(user_id: string, name: string, level: number) {
    const { data, error } = await supabase
      .from("skills")
      .update({ level })
      .eq("user_id", user_id)
      .eq("name", name)
      .select()
      .single();

    if (error) throw error;
    return data as Skill;
  },

  async findByName(user_id: string, name: string) {
    const { data, error } = await supabase
      .from("skills")
      .select("*")
      .eq("user_id", user_id)
      .eq("name", name);

    if (error) throw error;
    return data as Skill[];
  },
};
