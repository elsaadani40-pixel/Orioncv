import { SkillsService } from "@/lib/services/skills/skills.service";
import { MemoryService } from "@/lib/services/memory/memory.service";

export async function runTool(query: string, user_id: string) {
  const text = query.toLowerCase();

  // Skills tool
  if (text.includes("skill")) {
    return SkillsService.improve(user_id, "Node.js");
  }

  // Memory tool
  if (text.includes("remember")) {
    return MemoryService.add(user_id, {
      key: "note",
      value: query,
    });
  }

  return null;
}
