import { Logger } from "./logger";

export type RuntimeEnvironment =
  | "development"
  | "production"
  | "test";

export type SystemContext = Readonly<{
  requestId: string;

  startedAt: number;

  environment: RuntimeEnvironment;

  logger: Logger;
}>;

function resolveEnvironment(): RuntimeEnvironment {
  const env = process.env.NODE_ENV;

  if (env === "production") {
    return "production";
  }

  if (env === "test") {
    return "test";
  }

  return "development";
}

export function createSystemContext(): SystemContext {
  const requestId = crypto.randomUUID();

  const context: SystemContext = {
    requestId,

    startedAt: Date.now(),

    environment: resolveEnvironment(),

    logger: new Logger({
      requestId,
    }),
  };

  return Object.freeze(context);
}
