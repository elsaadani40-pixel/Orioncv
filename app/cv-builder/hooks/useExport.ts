import { useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { useCVBuilderStore } from '@/lib/resume/store/cv-builder.store';

export function useExport(renderTree: any, fullName: string | undefined) {
  const [exporting, setExporting] = useState(false);
  const cvData = useCVBuilderStore((state) => state.cvData);

  const exportPDF = useCallback(async () => {
    if (!cvData) {
      toast.error('لا توجد بيانات سيرة ذاتية للتصدير');
      return;
    }
    setExporting(true);
    const toastId = toast.loading('جاري إنشاء وتحميل PDF من السيرفر...');
    try {
      const response = await fetch('/api/export-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: cvData }),
      });

      if (!response.ok) {
        throw new Error('فشل السيرفر في توليد مستند الـ PDF');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${fullName || 'CV'}_Orion.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success('تم تحميل ملف PDF بنجاح');
    } catch (err: any) {
      console.error('[PDF_DOWNLOAD_ERROR]', err);
      toast.error(err.message || 'فشل تحميل مستند PDF');
    } finally {
      toast.dismiss(toastId);
      setExporting(false);
    }
  }, [cvData, fullName]);

  return { exporting, exportPDF };
}
