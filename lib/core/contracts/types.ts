// =========================
// DOMAIN ENUMS (STRICT CONTROLLED VALUES)
// =========================

export enum UserRole {
  OWNER = "owner",
  ADMIN = "admin",
  MEMBER = "member",
}

export enum ExperienceLevel {
  JUNIOR = "junior",
  MID = "mid",
  SENIOR = "senior",
}

// =========================
// CORE CONTEXT (IMMUTABLE EXECUTION CONTEXT)
// =========================

export type ExecutionContext = Readonly<{
  identityId: string;
  workspaceId: string;
  role: UserRole;
}>;

// =========================
// DOMAIN ENTITIES
// =========================

export type ResumeJob = Readonly<{
  title: string;
  description: string;
  requiredSkills: ReadonlyArray<string>;
}>;

// =========================
// CORE INPUT CONTRACT (VERSIONED)
// =========================

export type OrchestratorInputV3 = Readonly<{
  version: "v3";

  context: ExecutionContext;

  payload: {
    resumeText: string;

    job?: ResumeJob;

    experienceLevel: ExperienceLevel;
  };
}>;
