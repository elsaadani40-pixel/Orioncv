import { MemoryRepository } from "./repository";

export class MemoryStore {
  private repo = new MemoryRepository();

  async add(item: any) {
    return await this.repo.add(item);
  }

  async get(user_id: string) {
    return await this.repo.getByUser(user_id);
  }

  async buildContext(user_id: string) {
    const items = await this.get(user_id);

    return {
      skills: this.extract(items, "skill"),
      goals: this.extract(items, "goal"),
      weakAreas: this.extract(items, "behavior"),
      pastScores: items
        .filter((i) => i.type === "result")
        .map((i) => i.value?.score || 0),
    };
  }

  private extract(items: any[], type: string) {
    return items
      .filter((i) => i.type === type)
      .map((i) => i.value);
  }
}
