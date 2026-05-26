import { TraceStore } from "./trace-store";

type TraceStep = {
  name: string;
  duration: number;
  data?: unknown;
  timestamp: string;
};

export class Trace {
  private steps: TraceStep[] = [];
  private startTimes = new Map<string, number>();

  constructor(
    private requestId: string,
    private userId: string = "unknown"
  ) {}

  start(name: string) {
    this.startTimes.set(name, Date.now());
  }

  end(name: string, data?: unknown) {
    const start = this.startTimes.get(name);
    const duration = start ? Date.now() - start : 0;

    this.steps.push({
      name,
      duration,
      data,
      timestamp: new Date().toISOString(),
    });

    this.startTimes.delete(name);
  }

  async commit(status: "success" | "failed") {
    await TraceStore.save({
      requestId: this.requestId,
      userId: this.userId,
      status,
      steps: this.steps,
      createdAt: new Date().toISOString(),
    });
  }
}
