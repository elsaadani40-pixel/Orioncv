'use server';

import { createSupabaseServer } from '@/lib/supabase/server';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { generateSlug } from '@/lib/core/product/portfolio/utils/slug';

const CoverLetterSchema = z.object({
  fullName: z.string().min(2, 'الاسم الكامل مطلوب'),
  email: z.string().email('بريد إلكتروني غير صالح').optional().or(z.literal('')),
  phone: z.string().optional(),
  companyName: z.string().optional(),
  jobTitle: z.string().optional(),
  skills: z.array(z.string()).max(50),
  relevantExperience: z.string().optional(),
  customMessage: z.string().optional(),
  templateId: z.number().int().min(1).max(3),
});

export type CoverLetterFormValues = z.infer<typeof CoverLetterSchema>;

export async function saveCoverLetter(data: CoverLetterFormValues) {
  const supabase = await createSupabaseServer();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return { success: false, error: 'غير مصرح به، يرجى تسجيل الدخول أولاً' };
  }

  const validation = CoverLetterSchema.safeParse(data);
  if (!validation.success) {
    return { success: false, error: 'بيانات غير صالحة', details: validation.error.errors };
  }

  const baseSlug = generateSlug(data.fullName);
  const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
  const slug = `${baseSlug}-${uniqueSuffix}`;

  const { error } = await supabase.from('cover_letters').insert({
    user_id: user.id,
    full_name: data.fullName,
    email: data.email,
    phone: data.phone,
    company_name: data.companyName,
    job_title: data.jobTitle,
    skills: data.skills,
    relevant_experience: data.relevantExperience,
    custom_message: data.customMessage,
    public_slug: slug,
    template_id: data.templateId,
  });

  if (error) {
    console.error('[DATABASE_SAVE_COVER_LETTER_ERROR]:', error);
    return { success: false, error: 'فشل حفظ الخطاب في قاعدة البيانات السحابية' };
  }

  revalidatePath('/dashboard');
  return { success: true, slug };
}
