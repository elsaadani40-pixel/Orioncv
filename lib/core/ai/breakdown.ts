export function analyzeResume(text: string) {
  const lower = text.toLowerCase();

  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const keywords: string[] = [];
  const missingKeywords: string[] = [];

  const keywordDatabase = [
    "react",
    "next.js",
    "typescript",
    "node.js",
    "mongodb",
    "supabase",
    "tailwind",
    "api",
    "git",
    "leadership",
  ];

  keywordDatabase.forEach((keyword) => {
    if (lower.includes(keyword)) {
      keywords.push(keyword);
    } else {
      missingKeywords.push(keyword);
    }
  });

  if (text.length > 500) {
    strengths.push("Detailed resume content");
  } else {
    weaknesses.push("Resume content is too short");
  }

  if (keywords.length >= 5) {
    strengths.push("Strong technical keyword coverage");
  } else {
    weaknesses.push("Low ATS keyword optimization");
  }

  if (lower.includes("experience")) {
    strengths.push("Includes work experience");
  } else {
    weaknesses.push("Missing experience section");
  }

  if (lower.includes("projects")) {
    strengths.push("Projects section detected");
  } else {
    weaknesses.push("Projects section missing");
  }

  const score = Math.min(
    100,
    60 +
      strengths.length * 10 -
      weaknesses.length * 5
  );

  return {
    score,
    strengths,
    weaknesses,
    keywords,
    missingKeywords,
    recommendations: [
      "Add measurable achievements",
      "Improve ATS keyword optimization",
      "Use stronger action verbs",
    ],
  };
}
