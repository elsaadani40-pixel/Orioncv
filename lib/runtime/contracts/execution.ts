export type ExecutionMeta = {
  taskId: string;

  startTime: number;
  endTime?: number;

  attempts: number;

  status: "pending" | "running" | "success" | "failed" | "timeout";

  error?: string;

  duration?: number;
};
