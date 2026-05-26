export function generateInsights(data: any) {
  const insights: any[] = [];

  const score = data?.resume?.analysis?.score || 0;
  const match = data?.match?.score || 0;
  const skills = data?.resume?.extracted?.skills || [];

  // =========================
  // LOW SCORE INSIGHT
  // =========================
  if (score < 60) {
    insights.push({
      type: "warning",
      title: "Resume needs improvement",
      message: "Your CV score is below industry standard.",
    });
  }

  // =========================
  // MATCH INSIGHT
  // =========================
  if (match < 50 && match > 0) {
    insights.push({
      type: "danger",
      title: "Weak Job Match",
      message: "Your skills don't match this role well.",
    });
  }

  // =========================
  // SKILL INSIGHT
  // =========================
  if (skills.length < 5) {
    insights.push({
      type: "info",
      title: "Add more skills",
      message: "Your profile needs more technical depth.",
    });
  }

  // =========================
  // POSITIVE INSIGHT
  // =========================
  if (score > 80) {
    insights.push({
      type: "success",
      title: "Strong Profile",
      message: "Your CV is competitive in the market.",
    });
  }

  return insights;
}
