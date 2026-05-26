import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function saveMemory(query: string, output: any) {
  await supabase.from("user_memory").insert({
    key: "orchestrator_event",
    value: {
      query,
      output,
      ts: new Date().toISOString(),
    },
  });
}
