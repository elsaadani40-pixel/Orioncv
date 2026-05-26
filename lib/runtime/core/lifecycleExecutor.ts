import { RuntimeTask } from "../contracts/task";
import { ExecutionMeta } from "../contracts/execution";

export class LifecycleExecutor {
  private maxRetries = 2;
  private timeoutMs = 8000;

  async execute(task: RuntimeTask, input: any, context: any) {
    const meta: ExecutionMeta = {
      taskId: task.id,
      startTime: Date.now(),
      attempts: 0,
      status: "running",
    };

    let lastError: any;

    for (let attempt = 0; attempt <= this.maxRetries; attempt++) {
      meta.attempts = attempt + 1;

      try {
        const result = await this.withTimeout(
          task.execute(input, context),
          this.timeoutMs
        );

        meta.status = "success";
        meta.endTime = Date.now();
        meta.duration = meta.endTime - meta.startTime;

        return {
          success: true,
          data: result.data,
          meta,
        };
      } catch (err: any) {
        lastError = err;
        meta.status = "failed";
        meta.error = err.message;

        // retry only if not last attempt
        if (attempt < this.maxRetries) {
          continue;
        }
      }
    }

    meta.endTime = Date.now();
    meta.duration = meta.endTime - meta.startTime;

    return {
      success: false,
      error: lastError?.message || "Execution failed",
      meta,
    };
  }

  private withTimeout(promise: Promise<any>, ms: number) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error("Task timeout exceeded"));
      }, ms);

      promise
        .then((res) => {
          clearTimeout(timer);
          resolve(res);
        })
        .catch((err) => {
          clearTimeout(timer);
          reject(err);
        });
    });
  }
}
