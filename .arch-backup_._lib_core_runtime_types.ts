export type RuntimeState = {
  user_id: string;
  query: string;

  context?: any;
  route?: "ai" | "tool" | "hybrid";

  toolResult?: any;
  aiResult?: any;

  logs: string[];

  status: "init" | "context" | "route" | "running" | "done" | "error";
};
