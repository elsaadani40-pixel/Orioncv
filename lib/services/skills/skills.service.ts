import { SkillsRepository } from "./skills.repository";

export const SkillsService = {
  async getSkills(user_id: string) {
    return SkillsRepository.findAll(user_id);
  },

  async addSkill(user_id: string, name: string) {
    const existing = await SkillsRepository.findByName(user_id, name);

    if (existing.length > 0) {
      return existing[0];
    }

    return SkillsRepository.create({
      user_id,
      name,
      level: 10,
    });
  },

  async improveSkill(user_id: string, name: string, amount = 10) {
    const skills = await SkillsRepository.findByName(user_id, name);

    if (!skills.length) {
      return SkillsRepository.create({
        user_id,
        name,
        level: 10,
      });
    }

    const current = skills[0];

    const newLevel = Math.min(100, (current.level || 0) + amount);

    return SkillsRepository.updateLevel(user_id, name, newLevel);
  },

  async decreaseSkill(user_id: string, name: string, amount = 5) {
    const skills = await SkillsRepository.findByName(user_id, name);

    if (!skills.length) return null;

    const current = skills[0];

    const newLevel = Math.max(0, (current.level || 0) - amount);

    return SkillsRepository.updateLevel(user_id, name, newLevel);
  },
};
