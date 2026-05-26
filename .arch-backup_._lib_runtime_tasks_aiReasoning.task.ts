import {
  RuntimeTask,
  TaskResult,
} from "../contracts/task";

import { runAI } from "@/lib/core/ai/runAI";

export const AIReasoningTask: RuntimeTask<
  { prompt: string },
  any
> = {
  id: "ai.reasoning",

  name: "AI Reasoning Task",

  async execute(
    input,
    context
  ): Promise<TaskResult> {
    const result = await runAI(
      {
        memory: context.memory,
        skills: context.skills,
        history: context.history,
      },
      input.prompt
    );

    return {
      success: true,
      data: result,
      duration: 0,
    };
  },
};
