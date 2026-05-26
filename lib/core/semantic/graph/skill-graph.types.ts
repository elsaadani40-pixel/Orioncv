export type SkillNodeId = string;

/**
 * Strongly bounded numeric type (semantic safety concept)
 */
export type NormalizedScore = number; // must be 0..1 (validated at runtime)

/**
 * Skill Node (V3)
 * Immutable + AI-safe + graph-ready
 */
export type SkillNode = Readonly<{
  id: SkillNodeId;

  name: string;

  category:
    | "frontend"
    | "backend"
    | "database"
    | "devops"
    | "soft-skill"
    | "other";

  weight: NormalizedScore;

  confidence?: NormalizedScore;

  metadata?: {
    source?: "semantic" | "inferred" | "user";

    version?: string;
  };
}>;

/**
 * Relationship edge between skills (V3)
 */
export type SkillEdge = Readonly<{
  id: string;

  from: SkillNodeId;

  to: SkillNodeId;

  relation:
    | "requires"
    | "relates_to"
    | "enhances";

  strength: NormalizedScore;

  confidence?: NormalizedScore;

  explanation?: string;
}>;

/**
 * Complete Skill Graph (V3)
 */
export type SkillGraph = Readonly<{
  nodes: ReadonlyArray<SkillNode>;

  edges: ReadonlyArray<SkillEdge>;

  metadata?: {
    version: "v1";

    generatedAt: string;

    source: "semantic-engine";
  };
}>;
