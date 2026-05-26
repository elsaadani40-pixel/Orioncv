import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase/client';
import { saveCV as saveCVAction } from '@/app/actions/saveCV';
import toast from 'react-hot-toast';
import type { CVData } from '@/lib/resume/core/cv.types';

export function useSave(formData: CVData, selectedTemplateId: string | null) {
  const [saving, setSaving] = useState(false);
  const [shareLink, setShareLink] = useState<string | null>(null);

  const saveCV = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      toast.error('يرجى تسجيل الدخول أولاً');
      return;
    }
    if (!selectedTemplateId) {
      toast.error('الرجاء اختيار قالب أولاً');
      return;
    }
    setSaving(true);
    const toastId = toast.loading('جاري الحفظ...');
    try {
      const result = await saveCVAction({ 
        ...formData, 
        templateId: selectedTemplateId === 'newsweek' ? 1 : 2
      });
      if (!result.success) throw new Error(result.error);
      const link = `${window.location.origin}/share/${result.slug}`;
      setShareLink(link);
      toast.success('تم الحفظ!');
    } catch (err: any) {
      toast.error(err.message || 'فشل الحفظ');
    } finally {
      toast.dismiss(toastId);
      setSaving(false);
    }
  }, [formData, selectedTemplateId]);

  return { saving, shareLink, saveCV };
}
