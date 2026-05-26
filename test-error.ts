import { AppError } from "./lib/core/system/errors";

function run() {
  throw new AppError({
    code: "BAD_REQUEST",
    message: "test error",
    metadata: {
      source: "unit-test",
    },
  });
}

run();
