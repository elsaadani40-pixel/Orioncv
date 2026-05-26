import { MemoryRepository } from "./memory.repository";

export const MemoryService = {
  async getContext(user_id: string) {
    const memory = await MemoryRepository.findMany(user_id, 10);

    return memory.map((m) => ({
      key: m.key,
      value: m.value,
    }));
  },

  async addEvent(user_id: string, key: string, value: any) {
    return MemoryRepository.create({
      user_id,
      key,
      value,
    });
  },

  async getByKey(user_id: string, key: string) {
    return MemoryRepository.findByKey(user_id, key);
  },
};
