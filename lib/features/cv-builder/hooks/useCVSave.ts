import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase/client';
import { saveCV as saveCVAction } from '@/app/actions/saveCV';
import toast from 'react-hot-toast';

export function useCVSave() {
  const [saving, setSaving] = useState(false);
  const [shareLink, setShareLink] = useState<string | null>(null);

  const saveCV = useCallback(async (user: any, formData: any, templateId: string) => {
    if (!user) {
      toast.error('⚠️ يرجى تسجيل الدخول أولاً');
      return null;
    }
    if (!templateId) {
      toast.error('الرجاء اختيار قالب أولاً');
      return null;
    }
    setSaving(true);
    const toastId = toast.loading('جاري الحفظ...');
    try {
      const result = await saveCVAction({
        ...formData,
        templateId,
      });
      if (!result.success) throw new Error(result.error);
      const link = `${window.location.origin}/share/${result.slug}`;
      setShareLink(link);
      toast.success('تم الحفظ بنجاح!');
      return link;
    } catch (err: any) {
      toast.error(err.message || 'فشل الحفظ');
      return null;
    } finally {
      toast.dismiss(toastId);
      setSaving(false);
    }
  }, []);

  return { saving, shareLink, saveCV };
}
