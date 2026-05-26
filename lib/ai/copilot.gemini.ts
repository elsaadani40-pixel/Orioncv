'use server';

import { GoogleGenerativeAI } from '@google/generative-ai';
import { createSupabaseServer } from '@/lib/supabase/server';

export async function copilotWithGemini(message: string, userId: string) {
  const apiKey = process.env.GOOGLE_GEMINI_API_KEY;
  if (!apiKey) {
    return { success: false, error: 'GOOGLE_GEMINI_API_KEY missing' };
  }

  try {
    const supabase = await createSupabaseServer();
    
    // جلب ذاكرة المستخدم
    const { data: memory } = await supabase
      .from('user_memory')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(10);

    // جلب مهارات المستخدم
    const { data: skills } = await supabase
      .from('skills')
      .select('*')
      .eq('user_id', userId)
      .order('level', { ascending: false })
      .limit(10);

    const memoryText = (memory || []).map(m => `- ${m.key}: ${JSON.stringify(m.value)}`).join('\n');
    const skillsText = (skills || []).map(s => `- ${s.name}: ${s.level}%`).join('\n');

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `
You are Orion Copilot, a senior FAANG-level AI Career Coach.

RULES:
- Use memory + skills to personalize answers
- Be concise and practical
- Focus on career growth
- Give actionable steps
- Never be generic

USER MEMORY:
${memoryText}

USER SKILLS:
${skillsText}

USER QUESTION: ${message}
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const reply = response.text();

    // حفظ المحادثة
    await supabase.from('user_memory').insert({
      user_id: userId,
      key: 'chat_log',
      value: { message, reply, timestamp: new Date().toISOString() }
    });

    return { success: true, reply };
  } catch (error: any) {
    console.error('[GEMINI_COPILOT_ERROR]', error);
    return { success: false, error: error.message };
  }
}
