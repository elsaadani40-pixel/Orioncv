import { loadContext } from "./context.step";
import { routeStep } from "./router.step";
import { aiStep } from "./ai.step";
import { toolStep } from "./tool.step";

export async function runRuntime(user_id: string, query: string) {
  try {
    let state: any = {
      user_id,
      query,
      logs: [],
      status: "init",
    };

    // ======================
    // STEP 1: CONTEXT
    // ======================
    state = await loadContext(state);

    // ======================
    // STEP 2: ROUTING
    // ======================
    state = await routeStep(state);

    // ======================
    // STEP 3: EXECUTION
    // ======================
    if (state.route === "ai") {
      state = await aiStep(state);
    }

    if (state.route === "tool") {
      state = await toolStep(state);
    }

    if (state.route === "hybrid") {
      state = await toolStep(state);
      state = await aiStep(state);
    }

    // ======================
    // FINAL STATE
    // ======================
    state.status = "done";

    return {
      success: true,
      data: {
        result: state.aiResult || state.toolResult,
        logs: state.logs,
      },
    };
  } catch (err: any) {
    return {
      success: false,
      error: err.message,
    };
  }
}
