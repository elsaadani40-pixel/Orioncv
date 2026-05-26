'use server';

import { GoogleGenerativeAI } from '@google/generative-ai';

export async function analyzeCVWithGemini(cvText: string, jobTitle: string, jobDesc: string) {
  const apiKey = process.env.GOOGLE_GEMINI_API_KEY;
  if (!apiKey) return { success: false, error: 'GOOGLE_GEMINI_API_KEY missing' };

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    // استخدام النموذج الصحيح المتاح في إصدار v1beta
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const prompt = `
You are an ATS system. Extract skills and calculate ATS score (0-100) and match score (0-100).
Return a valid JSON object with this exact structure:
{"skills":[{"name":"skill","confidence":80}],"atsScore":75,"matchScore":70}

CV Content:
${cvText}

Job Title: ${jobTitle}
Job Description: ${jobDesc}
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const parsed = JSON.parse(text);

    return {
      success: true,
      data: {
        skills: parsed.skills || [],
        atsScore: parsed.atsScore || 50,
        matchScore: parsed.matchScore || 50,
        matchedSkills: [],
        missingSkills: [],
        recommendations: ['Review your CV for better keyword alignment']
      }
    };
  } catch (error: any) {
    console.error('[GEMINI_ANALYZE_ERROR]', error);
    return { success: false, error: error.message };
  }
}
