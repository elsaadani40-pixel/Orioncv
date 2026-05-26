export type RuntimeState =
  | "idle"
  | "context_loaded"
  | "planned"
  | "executing"
  | "ai_processing"
  | "tool_processing"
  | "completed"
  | "failed";

export type RuntimeEvent =
  | "LOAD_CONTEXT"
  | "CREATE_PLAN"
  | "RUN_TASK"
  | "AI_DONE"
  | "TOOL_DONE"
  | "ERROR"
  | "FINISH";

export type Transition = {
  from: RuntimeState;
  event: RuntimeEvent;
  to: RuntimeState;
  guard?: (ctx: any) => boolean;
  action?: (ctx: any) => Promise<any>;
};
