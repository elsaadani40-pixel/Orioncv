export type LogLevel = "info" | "warn" | "error" | "debug";

type LoggerConfig = {
  requestId: string;
};

type LogPayload = {
  scope: string;
  message: string;
  data?: unknown;
  meta?: Record<string, unknown>;
};

export class Logger {
  constructor(private config: LoggerConfig) {}

  private write(level: LogLevel, payload: LogPayload) {
    process.stdout.write(
      JSON.stringify({
        timestamp: new Date().toISOString(),
        level,
        requestId: this.config.requestId,
        scope: payload.scope,
        message: payload.message,
        data: payload.data || null,
        meta: payload.meta || null,
      }) + "\n"
    );
  }

  info(p: LogPayload) {
    this.write("info", p);
  }

  warn(p: LogPayload) {
    this.write("warn", p);
  }

  error(p: LogPayload) {
    this.write("error", p);
  }

  debug(p: LogPayload) {
    this.write("debug", p);
  }
}
