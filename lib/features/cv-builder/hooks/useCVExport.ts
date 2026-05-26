import { useState, useCallback } from 'react';
import { RenderEngine } from '@/lib/resume/engine/render.engine';
import { getTemplate } from '@/lib/resume/templates/registry';
import { exportToPDF } from '@/lib/resume/export/pdf.exporter';
import toast from 'react-hot-toast';

export function useCVExport() {
  const [exporting, setExporting] = useState(false);

  const exportPDF = useCallback(async (cvData: any, templateId: string, fullName: string) => {
    const template = getTemplate(templateId);
    if (!template) {
      toast.error('قالب غير موجود');
      return;
    }
    const renderTree = RenderEngine.buildRenderTree(cvData, template);
    setExporting(true);
    const toastId = toast.loading('جاري إنشاء PDF...');
    try {
      const pdfBuffer = await exportToPDF(renderTree);
      const blob = new Blob([pdfBuffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${fullName || 'CV'}_Orion.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success('تم تصدير PDF بنجاح');
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || 'فشل التصدير');
    } finally {
      toast.dismiss(toastId);
      setExporting(false);
    }
  }, []);

  return { exporting, exportPDF };
}
