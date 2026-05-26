import { MemoryService } from "@/lib/services/memory/memory.service";
import { SkillsService } from "@/lib/services/skills/skills.service";
import { ResumeService } from "@/lib/services/resume/resume.service";

export async function loadContext(state: any) {
  const [memory, skills, history] = await Promise.all([
    MemoryService.getContext(state.user_id),
    SkillsService.getSkills(state.user_id),
    ResumeService.getHistory(state.user_id),
  ]);

  return {
    ...state,
    context: { memory, skills, history },
    status: "context",
    logs: [...state.logs, "context_loaded"],
  };
}
