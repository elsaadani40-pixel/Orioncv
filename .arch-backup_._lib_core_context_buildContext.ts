import { MemoryService } from "@/lib/services/memory/memory.service";
import { SkillsService } from "@/lib/services/skills/skills.service";
import { ResumeService } from "@/lib/services/resume/resume.service";

export async function buildContext(user_id: string) {
  const [memory, skills, history] = await Promise.all([
    MemoryService.getAll(user_id),
    SkillsService.getAll(user_id),
    ResumeService.getHistory(user_id),
  ]);

  return {
    memory,
    skills,
    history,
  };
}
