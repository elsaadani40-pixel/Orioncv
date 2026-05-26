import { SemanticProfile } from "../contracts/semantic.types";

import {
  SkillGraph,
  SkillNode,
  SkillEdge,
} from "./skill-graph.types";

/**
 * Skill Graph Engine V3
 * Production-grade semantic relationship builder
 */

export class SkillGraphEngine {
  build(profile: SemanticProfile): SkillGraph {
    const nodes: SkillNode[] = [];
    const edges: SkillEdge[] = [];

    // 1. Normalize + deduplicate skills
    const normalizedSkills = this.normalizeSkills(
      profile
    );

    // 2. Build nodes
    for (const skill of normalizedSkills) {
      nodes.push({
        id: skill.id,

        name: skill.name,

        category: this.categorize(skill.name),

        weight: skill.confidence,

        confidence: skill.confidence,
      });
    }

    // 3. Build intelligent edges (controlled complexity)
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];

        const relation = this.analyzeRelation(a, b);

        if (relation.strength > 0.45) {
          edges.push({
            id: `${a.id}-${b.id}`,

            from: a.id,

            to: b.id,

            relation: relation.type,

            strength: relation.strength,

            confidence: relation.confidence,

            explanation: relation.explanation,
          });
        }
      }
    }

    return {
      nodes,

      edges,

      metadata: {
        version: "v1",

        generatedAt: new Date().toISOString(),

        source: "semantic-engine",
      },
    };
  }

  /**
   * Normalize skills (dedupe + cleanup)
   */
  private normalizeSkills(profile: SemanticProfile) {
    const map = new Map<string, any>();

    for (const skill of profile.skills) {
      const key = skill.name
        .toLowerCase()
        .trim();

      if (!map.has(key)) {
        map.set(key, {
          ...skill,
          id: key,
        });
      } else {
        // merge confidence if duplicate
        const existing = map.get(key);

        existing.confidence = Math.max(
          existing.confidence,
          skill.confidence
        );
      }
    }

    return Array.from(map.values());
  }

  /**
   * Better categorization (extensible hook)
   */
  private categorize(skill: string) {
    const s = skill.toLowerCase();

    const frontend = [
      "react",
      "vue",
      "angular",
      "css",
      "html",
    ];

    const backend = [
      "node",
      "express",
      "api",
      "server",
    ];

    const database = ["sql", "mongo", "database"];

    const devops = ["docker", "aws", "kubernetes"];

    if (frontend.some((x) => s.includes(x)))
      return "frontend";

    if (backend.some((x) => s.includes(x)))
      return "backend";

    if (database.some((x) => s.includes(x)))
      return "database";

    if (devops.some((x) => s.includes(x)))
      return "devops";

    return "other";
  }

  /**
   * REAL semantic relation engine (V3 logic)
   */
  private analyzeRelation(a: any, b: any) {
    let strength = 0.2;
    let type: any = "relates_to";
    let explanation = "weak semantic relation";

    // same category boost
    if (a.category === b.category) {
      strength += 0.4;
      type = "enhances";
      explanation = "same domain synergy";
    }

    // complementary boost
    const pairs = [
      ["frontend", "backend"],
      ["backend", "database"],
      ["devops", "backend"],
    ];

    const isComplementary = pairs.some(
      (p) =>
        (p[0] === a.category &&
          p[1] === b.category) ||
        (p[1] === a.category &&
          p[0] === b.category)
    );

    if (isComplementary) {
      strength += 0.3;
      type = "requires";
      explanation = "complementary stack relationship";
    }

    // confidence propagation
    const confidence = (a.confidence + b.confidence) / 2;

    return {
      strength: Math.min(1, strength),
      type,
      confidence,
      explanation,
    };
  }
}
