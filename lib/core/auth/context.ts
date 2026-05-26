import { AppError } from "../system/errors";

export type AuthContext = {
  identityId: string;
  workspaceId: string;
  role: "owner" | "admin" | "member";
};

export async function createRequestContext(req: Request): Promise<AuthContext> {
  const authHeader = req.headers.get("authorization");

  if (!authHeader) {
    throw new AppError({
      code: "UNAUTHORIZED",
      message: "Missing auth token",
      severity: "high",
    });
  }

  // NOTE: placeholder for real JWT verification
  const fakeDecoded = {
    identityId: "user_123",
    workspaceId: "ws_123",
    role: "member",
  };

  return fakeDecoded;
}
