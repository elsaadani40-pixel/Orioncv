export type PlanType = "free" | "pro" | "enterprise";

export type UserPlan = {
  user_id: string;
  plan: PlanType;
  credits: number;
  updated_at?: string;
};

// =========================
// BUSINESS RULES
// =========================

const FREE_LIMIT = 10;

// =========================
// CHECK IF USER CAN USE AI
// =========================
export function canUseAI(plan: UserPlan): boolean {
  if (!plan) return false;

  // Pro & Enterprise = unlimited
  if (plan.plan === "pro" || plan.plan === "enterprise") {
    return true;
  }

  // Free plan check
  return (plan.credits || 0) > 0;
}

// =========================
// DEDUCT CREDIT SAFELY
// =========================
export function deductCredit(plan: UserPlan): UserPlan {
  if (!plan) {
    throw new Error("Invalid plan object");
  }

  // Pro users never lose credits
  if (plan.plan === "pro" || plan.plan === "enterprise") {
    return plan;
  }

  const currentCredits = plan.credits ?? FREE_LIMIT;

  return {
    ...plan,
    credits: Math.max(currentCredits - 1, 0),
    updated_at: new Date().toISOString(),
  };
}

// =========================
// RESET CREDITS (monthly refill logic)
// =========================
export function resetCredits(plan: UserPlan): UserPlan {
  if (plan.plan === "free") {
    return {
      ...plan,
      credits: FREE_LIMIT,
      updated_at: new Date().toISOString(),
    };
  }

  return plan;
}

// =========================
// GET PLAN LIMITS
// =========================
export function getPlanLimits(plan: PlanType) {
  switch (plan) {
    case "pro":
      return {
        unlimited: true,
        credits: -1,
      };

    case "enterprise":
      return {
        unlimited: true,
        credits: -1,
      };

    case "free":
    default:
      return {
        unlimited: false,
        credits: FREE_LIMIT,
      };
  }
}
