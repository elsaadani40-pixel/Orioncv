import { supabaseAuth } from "./supabaseAuth";

export interface Identity {
  id: string;
  email: string;
}

export interface Workspace {
  id: string;
  slug: string;
  plan: string;
}

export interface Permissions {
  role: "owner" | "admin" | "member";
}

export interface RequestContext {
  identity: Identity;
  workspace: Workspace;
  permissions: Permissions;
}

export async function createRequestContext(
  req: Request
): Promise<RequestContext | null> {
  try {
    const authHeader = req.headers.get("authorization");

    if (!authHeader?.startsWith("Bearer ")) {
      return null;
    }

    const token = authHeader.replace("Bearer ", "");

    const {
      data: { user },
      error,
    } = await supabaseAuth.auth.getUser(token);

    if (error || !user) {
      return null;
    }

    /**
     * Temporary workspace resolution
     * Later:
     * resolve from memberships/org tables
     */
    const workspace: Workspace = {
      id: user.id,
      slug: "personal",
      plan: "FREE",
    };

    return {
      identity: {
        id: user.id,
        email: user.email || "",
      },

      workspace,

      permissions: {
        role: "owner",
      },
    };
  } catch {
    return null;
  }
}
