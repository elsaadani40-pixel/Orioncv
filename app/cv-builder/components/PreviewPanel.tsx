'use client';

import { useEffect, useMemo } from 'react';
import { useCVStore } from '@/store/cvStore';
import { useCVBuilderStore } from '@/lib/resume/store/cv-builder.store';
import { CVMapper } from '@/lib/resume/core/cv.mapper';
import { RenderEngine } from '@/lib/resume/engine/render.engine';
import { WebRenderer } from '@/lib/resume/renderer/web';
import { getTemplate } from '@/lib/resume/templates/registry';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';

export function PreviewPanel() {
  const {
    fullName, title, email, phone, location, summary,
    skills, experiences, education, projects,
  } = useCVStore();

  const { selectedTemplateId, setCVData } = useCVBuilderStore();

  // تحويل بيانات الـ store إلى CVData (باستخدام CVMapper)
  const cvData = useMemo(() => {
    const formData = {
      fullName, title, email, phone, location, summary,
      skills: skills.map(s => ({ name: s, level: 80 })),
      experiences: experiences.map(exp => ({ ...exp, current: !exp.endDate })),
      education: education.map(edu => ({ ...edu, current: !edu.endDate })),
      projects: projects,
    };
    return CVMapper.fromFormData(formData);
  }, [fullName, title, email, phone, location, summary, skills, experiences, education, projects]);

  useEffect(() => {
    setCVData(cvData);
  }, [cvData, setCVData]);

  const template = getTemplate(selectedTemplateId);
  const renderTree = useMemo(() => {
    if (!cvData || !template) return null;
    return RenderEngine.buildRenderTree(cvData, template);
  }, [cvData, template]);

  if (!renderTree) return <div className="text-center text-gray-500">لا توجد بيانات للمعاينة</div>;

  return (
    <ErrorBoundary fallback={<div className="text-red-500 p-4">حدث خطأ في عرض المعاينة</div>}>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 overflow-auto max-h-[90vh]">
        <WebRenderer node={renderTree} />
      </div>
    </ErrorBoundary>
  );
}
