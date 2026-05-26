'use server';

import OpenAI from 'openai';
import { createSupabaseServer } from '@/lib/supabase/server';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function tailorAchievement(achievementText: string, targetSkill: string) {
  // التحقق من هوية واشتراك العميل لمنع الهجمات
  const supabase = await createSupabaseServer();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return { success: false, error: 'غير مصرح به، يرجى تسجيل الدخول أولاً' };
  }

  if (!achievementText.trim() || !targetSkill.trim()) {
    return { success: false, error: 'الرجاء إدخال النص والمهارة المستهدفة' };
  }

  try {
    // استدعاء OpenAI لإعادة الصياغة المهنية بصيغة JSON آمنة ومباشرة
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      temperature: 0.3,
      response_format: { type: "json_object" }, // حظر النصوص التمهيدية المشتتة
      messages: [
        {
          role: 'system',
          content: `
You are a senior FAANG executive resume writer.
Your job is to rewrite a resume bullet point/achievement using the professional STAR method (Situation, Task, Action, Result).
You must naturally incorporate the user's TARGET SKILL into the rewritten bullet.

RULES:
- Make it high-impact and professional.
- Start with a strong action verb.
- Quantify the result where realistic (use metrics/percentages).
- Return ONLY valid JSON format with the rewritten text in both Arabic and English.

OUTPUT SCHEMA:
{
  "arabic": "string (the rewritten STAR bullet in Arabic)",
  "english": "string (the rewritten STAR bullet in English)",
  "confidence": number (0-100)
}
          `.trim(),
        },
        {
          role: 'user',
          content: `
ORIGINAL BULLET:
"${achievementText}"

TARGET SKILL TO WEAVE IN:
"${targetSkill}"
          `.trim(),
        }
      ]
    });

    const rawContent = response.choices[0].message.content || "{}";
    const parsed = JSON.parse(rawContent);

    return {
      success: true,
      data: parsed
    };
  } catch (err: any) {
    console.error("[TAILOR_ACHIEVEMENT_ERROR]:", err);
    return { success: false, error: err.message || 'فشلت معالجة إعادة الصياغة بالذكاء الاصطناعي' };
  }
}
