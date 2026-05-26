import { RuntimeContainer } from "../container/runtimeContainer";
import { LifecycleExecutor } from "../core/lifecycleExecutor";
import { TraceCollector } from "../observability/traceCollector";
import { createPlan } from "../planner/createPlan";
import { buildContext } from "@/lib/core/context/buildContext";

import { StateMachine } from "../state-machine/machine";
import { RuntimeState } from "../state-machine/types";

export class RuntimeKernel {
  constructor(
    private container: RuntimeContainer,
    private executor: LifecycleExecutor
  ) {}

  async run(user_id: string, query: string) {
    const trace = new TraceCollector(user_id, query);

    let state: RuntimeState = "idle";

    const context = {
      user_id,
      query,
      ...(await buildContext(user_id)),
      trace,
    };

    const machine = new StateMachine([
      {
        from: "idle",
        event: "LOAD_CONTEXT",
        to: "context_loaded",
      },

      {
        from: "context_loaded",
        event: "CREATE_PLAN",
        to: "planned",
      },

      {
        from: "planned",
        event: "RUN_TASK",
        to: "executing",
      },

      {
        from: "executing",
        event: "FINISH",
        to: "completed",
      },
    ]);

    // =====================
    // STATE FLOW START
    // =====================

    state = await machine.send("LOAD_CONTEXT", context);
    trace.log({ id: crypto.randomUUID(), taskId: "system", type: "info" });

    const plan = createPlan(query);

    state = await machine.send("CREATE_PLAN", context);

    const results = [];

    state = await machine.send("RUN_TASK", context);

    for (const taskId of plan) {
      const task = this.container.get(taskId);

      if (!task) continue;

      const result = await this.executor.execute(
        task,
        { query },
        context
      );

      results.push({ taskId, result });
    }

    state = await machine.send("FINISH", context);

    trace.finish();

    return {
      success: true,
      data: {
        state,
        plan,
        results,
        trace,
      },
    };
  }
}
