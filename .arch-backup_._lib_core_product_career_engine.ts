import { CareerInput, CareerPlan } from "./types";

export class CareerEngine {
  generate(input: CareerInput): CareerPlan {
    const { currentSkills, jobGaps, experienceLevel } = input;

    return {
      currentLevel: experienceLevel,
      targetLevel: this.mapNextLevel(experienceLevel),

      strengths: this.getStrengths(currentSkills),

      weaknesses: jobGaps,

      prioritySkills: jobGaps.slice(0, 5),

      roadmap: this.buildRoadmap(jobGaps),
    };
  }

  private mapNextLevel(level: string) {
    if (level === "junior") return "mid";
    if (level === "mid") return "senior";
    return "lead";
  }

  private getStrengths(skills: string[]) {
    return skills.length > 5
      ? ["Strong technical foundation"]
      : ["Basic technical foundation"];
  }

  private buildRoadmap(gaps: string[]) {
    return gaps.map((skill) => ({
      title: `Master ${skill}`,
      description: `Learn and apply ${skill} in real projects`,
      duration: "2-4 weeks",
      skills: [skill],
      actions: [
        `Study ${skill}`,
        `Build project using ${skill}`,
        `Practice interview questions`,
      ],
    }));
  }
}
