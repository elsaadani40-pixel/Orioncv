export async function getUserPlan(user_id: string) {
  // لاحقًا تربطها بـ Supabase
  return {
    user_id,
    plan: "free",
    credits: 10,
  };
}
