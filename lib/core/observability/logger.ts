export type LogLevel = "info" | "warn" | "error";

export type LogEvent<TMeta = Record<string, unknown>> = Readonly<{
  level: LogLevel;
  message: string;
  requestId?: string;
  timestamp: number;
  meta?: TMeta;
}>;

/**
 * ORION LOGGER V3
 * --------------
 * Structured logging layer (transport-ready)
 */

export class Logger {
  /**
   * Core logging method
   */
  static log<TMeta = Record<string, unknown>>(
    event: LogEvent<TMeta>
  ): void {
    const payload = {
      ...event,
      timestamp: event.timestamp ?? Date.now(),
    };

    console.log("[LOG]", JSON.stringify(payload));
  }

  /**
   * Info level log
   */
  static info<TMeta = Record<string, unknown>>(
    message: string,
    meta?: TMeta,
    requestId?: string
  ): void {
    this.log({
      level: "info",
      message,
      requestId,
      timestamp: Date.now(),
      meta,
    });
  }

  /**
   * Warning log
   */
  static warn<TMeta = Record<string, unknown>>(
    message: string,
    meta?: TMeta,
    requestId?: string
  ): void {
    this.log({
      level: "warn",
      message,
      requestId,
      timestamp: Date.now(),
      meta,
    });
  }

  /**
   * Error log
   */
  static error<TMeta = Record<string, unknown>>(
    message: string,
    meta?: TMeta,
    requestId?: string
  ): void {
    this.log({
      level: "error",
      message,
      requestId,
      timestamp: Date.now(),
      meta,
    });
  }
}
