'use server';

import { createSupabaseServer } from '@/lib/supabase/server';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { generateSlug } from '@/lib/core/product/portfolio/utils/slug';
import { cvFormSchema, CVFormValues } from '@/lib/validations/cvSchema';

const CVSchema = cvFormSchema.extend({
  templateId: z.number().int().min(1).max(3),
});

export async function saveCV(data: CVFormValues & { templateId: number }) {
  const supabase = await createSupabaseServer();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return { success: false, error: 'غير مصرح به، يرجى تسجيل الدخول أولاً' };
  }

  const validation = CVSchema.safeParse(data);
  if (!validation.success) {
    return { success: false, error: 'بيانات غير صالحة', details: validation.error.errors };
  }

  const baseSlug = generateSlug(data.fullName);
  const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
  const slug = `${baseSlug}-${uniqueSuffix}`;

  const { error } = await supabase.from('user_cvs').insert({
    user_id: user.id,
    full_name: data.fullName,
    title: data.title,
    email: data.email,
    phone: data.phone,
    location: data.location,
    summary: data.summary,
    skills: data.skills,
    experiences: data.experiences,
    education: data.education,
    projects: data.projects,
    template_id: data.templateId,
    public_slug: slug,
  });

  if (error) {
    console.error('[DATABASE_SAVE_CV_ERROR]:', error);
    return { success: false, error: 'فشل الحفظ في قاعدة البيانات' };
  }

  revalidatePath('/dashboard');
  return { success: true, slug };
}
