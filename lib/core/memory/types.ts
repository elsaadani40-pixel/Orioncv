export type MemoryItem = {
  id: string;

  user_id: string;

  type: "skill" | "goal" | "job" | "behavior" | "result";

  key: string;

  value: any;

  importance: number; // 0 - 1

  createdAt: number;
};

export type MemoryContext = {
  skills: string[];
  goals: string[];
  weakAreas: string[];
  pastScores: number[];
};
