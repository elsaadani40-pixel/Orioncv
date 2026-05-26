import { RuntimeContainer } from "./container/runtimeContainer";
import { AIReasoningTask } from "./tasks/aiReasoning.task";
import { ToolTask } from "./tasks/tool.task";

import { LifecycleExecutor } from "./core/lifecycleExecutor";
import { createPlan } from "./planner/createPlan";

import { buildContext } from "@/lib/core/context/buildContext";

export function createRuntime() {
  const container = new RuntimeContainer();

  // isolate per instance
  container.register(AIReasoningTask);
  container.register(ToolTask);

  const executor = new LifecycleExecutor();

  return {
    async run(user_id: string, query: string) {
      const context = {
        user_id,
        query,
        ...(await buildContext(user_id)),
      };

      const plan = createPlan(query);

      const results = [];

      for (const taskId of plan) {
        const task = container.get(taskId);

        if (!task) continue;

        const result = await executor.execute(
          task,
          { query },
          context
        );

        results.push({
          taskId,
          result,
        });
      }

      return {
        plan,
        results,
      };
    },
  };
}
