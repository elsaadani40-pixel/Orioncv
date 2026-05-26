import {
  RuntimeTask,
  TaskResult,
} from "../contracts/task";

import { runTool } from "@/lib/core/tools/runTool";

export const ToolTask: RuntimeTask<
  { query: string },
  any
> = {
  id: "tool.execute",

  name: "Tool Execution Task",

  async execute(
    input,
    context
  ): Promise<TaskResult> {
    const result = await runTool(
      input.query,
      context.user_id
    );

    return {
      success: true,
      data: result,
      duration: 0,
    };
  },
};
