import { RuntimeTask } from "../contracts/task";

export class RuntimeContainer {
  private tasks = new Map<string, RuntimeTask>();

  register(task: RuntimeTask) {
    this.tasks.set(task.id, task);
  }

  get(taskId: string) {
    return this.tasks.get(taskId);
  }

  snapshot() {
    return Array.from(this.tasks.keys());
  }
}
