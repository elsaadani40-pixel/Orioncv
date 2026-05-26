'use server';

export async function analyzeWithKeywords(cvText: string, jobTitle: string, jobDescription: string) {
  const cvLower = cvText.toLowerCase();
  const jobLower = (jobTitle + " " + jobDescription).toLowerCase();

  const keywordsList = [
    "react", "next.js", "node.js", "typescript", "javascript", "python",
    "html", "css", "tailwind", "redux", "mongodb", "postgresql",
    "git", "docker", "aws", "azure", "graphql"
  ];

  const foundKeywords = keywordsList.filter(keyword => cvLower.includes(keyword));
  const matchedSkills = keywordsList.filter(keyword => cvLower.includes(keyword) && jobLower.includes(keyword));
  const missingSkills = keywordsList.filter(keyword => jobLower.includes(keyword) && !cvLower.includes(keyword));

  let matchScore = Math.min(98, Math.floor((matchedSkills.length / Math.max(1, keywordsList.length)) * 100));
  let atsScore = Math.min(98, matchScore + (cvText.length > 500 ? 10 : 0) + (foundKeywords.length > 5 ? 5 : 0));

  const recommendations = [];
  if (missingSkills.length > 0) recommendations.push(`أضف الكلمات المفتاحية: ${missingSkills.slice(0, 3).join(", ")}`);
  if (cvText.length < 300) recommendations.push("السيرة الذاتية قصيرة جداً، أضف المزيد من التفاصيل.");
  if (foundKeywords.length < 5) recommendations.push("أضف المزيد من المهارات التقنية المطلوبة.");
  if (recommendations.length === 0) recommendations.push("سيرتك الذاتية ممتازة! شاركها مع الشركات الكبرى.");

  const skills = foundKeywords.map(name => ({ name, confidence: 75 }));

  return {
    success: true,
    data: {
      skills,
      atsScore,
      matchScore,
      matchedSkills,
      missingSkills,
      recommendations
    }
  };
}
