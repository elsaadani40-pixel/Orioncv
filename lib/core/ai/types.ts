export type AIResponse<T> = {
  success: boolean;
  data: T;
  error?: string;
};

export type CareerInsight = {
  summary: string;
  insights: string[];
  recommendations: string[];
  riskLevel: "low" | "medium" | "high";
  nextAction: string;
};
