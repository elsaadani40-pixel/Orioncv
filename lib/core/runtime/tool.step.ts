import { SkillsService } from "@/lib/services/skills/skills.service";

export async function toolStep(state: any) {
  let result = null;

  const text = state.query.toLowerCase();

  if (text.includes("skill")) {
    result = await SkillsService.improveSkill(
      state.user_id,
      "Node.js"
    );
  }

  return {
    ...state,
    toolResult: result,
    status: "running",
    logs: [...state.logs, "tool_executed"],
  };
}
