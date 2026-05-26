import { RuntimeTask } from "../contracts/task";

class TaskRegistry {
  private tasks = new Map<
    string,
    RuntimeTask
  >();

  register(task: RuntimeTask) {
    this.tasks.set(task.id, task);
  }

  get(taskId: string) {
    return this.tasks.get(taskId);
  }

  list() {
    return Array.from(
      this.tasks.values()
    );
  }
}

export const registry =
  new TaskRegistry();
