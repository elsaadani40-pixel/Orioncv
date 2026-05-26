import {
  RuntimeContext,
  RuntimeTask,
} from "../contracts/task";

export class RuntimeExecutor {
  async execute(
    task: RuntimeTask,
    input: any,
    context: RuntimeContext
  ) {
    const started = Date.now();

    try {
      const result = await task.execute(
        input,
        context
      );

      return {
        ...result,
        duration:
          Date.now() - started,
      };
    } catch (err: any) {
      return {
        success: false,
        error:
          err.message ||
          "Execution failed",

        duration:
          Date.now() - started,
      };
    }
  }
}
