import { RuntimeContainer } from "./container/runtimeContainer";
import { LifecycleExecutor } from "./core/lifecycleExecutor";
import { RuntimeKernel } from "./kernel/runtimeKernel";

import { AIReasoningTask } from "./tasks/aiReasoning.task";
import { ToolTask } from "./tasks/tool.task";

export async function runRuntime(user_id: string, query: string) {
  // fresh container per request (important)
  const container = new RuntimeContainer();

  container.register(AIReasoningTask);
  container.register(ToolTask);

  const executor = new LifecycleExecutor();

  const kernel = new RuntimeKernel(container, executor);

  return kernel.run(user_id, query);
}
