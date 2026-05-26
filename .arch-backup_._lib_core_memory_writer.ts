import { MemoryStore } from "./store";

export class MemoryWriter {
  constructor(private store: MemoryStore) {}

  capture(user_id: string, event: any) {
    // skill detection
    if (event.type === "skill_used") {
      this.store.add({
        id: crypto.randomUUID(),
        user_id,
        type: "skill",
        key: "skill",
        value: event.skill,
        importance: 0.7,
        createdAt: Date.now(),
      });
    }

    // result tracking
    if (event.type === "analysis_result") {
      this.store.add({
        id: crypto.randomUUID(),
        user_id,
        type: "result",
        key: "score",
        value: event.data,
        importance: 1,
        createdAt: Date.now(),
      });
    }

    // goal tracking
    if (event.type === "goal_set") {
      this.store.add({
        id: crypto.randomUUID(),
        user_id,
        type: "goal",
        key: "goal",
        value: event.goal,
        importance: 0.9,
        createdAt: Date.now(),
      });
    }
  }
}
