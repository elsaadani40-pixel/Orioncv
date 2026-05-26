export function generateRecommendations(data: any) {
  const recommendations: any[] = [];

  const skills = data?.resume?.extracted?.skills || [];
  const match = data?.match?.score || 0;
  const career = data?.career || null;

  // =========================
  // LOW MATCH JOB FIX
  // =========================
  if (match < 60 && match > 0) {
    recommendations.push({
      type: "job",
      priority: "high",
      title: "Improve Job Match",
      message:
        "Focus on missing skills to increase job compatibility.",
    });
  }

  // =========================
  // SKILL GAP DETECTION
  // =========================
  if (skills.length < 5) {
    recommendations.push({
      type: "skill",
      priority: "high",
      title: "Expand Skill Set",
      message:
        "Add more technical skills to strengthen your profile.",
    });
  }

  // =========================
  // CAREER PATH
  // =========================
  if (career?.prioritySkills?.length) {
    recommendations.push({
      type: "learning",
      priority: "medium",
      title: "Focus Learning Path",
      message: `Start with: ${career.prioritySkills[0]}`,
    });
  }

  // =========================
  // POSITIVE STATE
  // =========================
  if (match > 80) {
    recommendations.push({
      type: "growth",
      priority: "low",
      title: "Strong Profile",
      message:
        "You are ready for high-level job applications.",
    });
  }

  return recommendations;
}
