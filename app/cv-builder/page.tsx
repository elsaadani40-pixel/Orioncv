'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useCVStore } from '@/store/cvStore';
import { useCVBuilderStore } from '@/lib/resume/store/cv-builder.store';
import { supabase } from '@/lib/supabase/client';
import { WebRenderer } from '@/lib/resume/renderer/web';
import { CVMapper } from '@/lib/resume/core/cv.mapper';
import { RenderEngine } from '@/lib/resume/engine/render.engine';
import { getTemplate } from '@/lib/resume/templates/registry';
import { TopToolbar } from './components/TopToolbar';
import { EditingSidebar } from './components/EditingSidebar';
import { AIPanel } from './components/AIPanel';
import { TemplateSelector } from './components/TemplateSelector';
import { fadeIn } from '@/lib/design-system/motion';

import { useSave } from './hooks/useSave';
import { useExport } from './hooks/useExport';

export default function CVBuilderPage() {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<'web' | 'pdf'>('web');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isAIPanelOpen, setIsAIPanelOpen] = useState(true);
  const [containerWidth, setContainerWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [user, setUser] = useState<any>(null);

  // حارس تفاوت الرندرة لمنع الأخطاء البصرية (Hydration Shield Guard)
  const [hasHydrated, setHasHydrated] = useState(false);
  useEffect(() => {
    setHasHydrated(true); // تنشيط الحارس فقط بعد اكتمال التحميل الفعلي بالمتصفح
  }, []);

  const { reset, ...formData } = useCVStore();
  const { setCVData, setTemplate } = useCVBuilderStore();

  const cvData = CVMapper.fromFormData(formData);

  useEffect(() => {
    setCVData(cvData);
  }, [cvData, setCVData]);

  useEffect(() => {
    if (selectedTemplateId) setTemplate(selectedTemplateId);
  }, [selectedTemplateId, setTemplate]);

  const template = selectedTemplateId ? getTemplate(selectedTemplateId) : null;
  const renderTree = template ? RenderEngine.buildRenderTree(cvData, template) : null;

  const { saving, shareLink, saveCV } = useSave(formData, selectedTemplateId);
  const { exporting, exportPDF } = useExport(renderTree, formData.fullName);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) setContainerWidth(containerRef.current.clientWidth);
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
  }, []);

  if (!selectedTemplateId) {
    return <TemplateSelector onSelectTemplate={setSelectedTemplateId} />;
  }

  // إذا لم يكتمل تحميل كائنات المتصفح بعد، نعرض واجهة تحميل خفيفة لمنع تضارب الـ HTML
  if (!hasHydrated) {
    return (
      <div className="h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-900">
        <div className="animate-pulse text-sm text-neutral-400">جاري تحميل واجهة منشئ السيرة الذاتية...</div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-neutral-50 dark:bg-neutral-900 overflow-hidden">
      <TopToolbar
        previewMode={previewMode}
        onPreviewModeChange={setPreviewMode}
        onExport={exportPDF}
        onSave={saveCV}
        exporting={exporting}
        saving={saving}
        shareLink={shareLink}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        onToggleAI={() => setIsAIPanelOpen(!isAIPanelOpen)}
        isSidebarOpen={isSidebarOpen}
        isAIPanelOpen={isAIPanelOpen}
        onBack={() => {
          setSelectedTemplateId(null);
          reset();
        }}
      />
      <div className="flex-1 flex overflow-hidden">
        <EditingSidebar isOpen={isSidebarOpen} />
        <motion.main
          variants={fadeIn}
          initial="initial"
          animate="animate"
          className="flex-1 overflow-auto p-6"
        >
          <div ref={containerRef} className="max-w-5xl mx-auto">
            {renderTree && (
              <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl overflow-hidden transition-all">
                <WebRenderer node={renderTree} containerWidth={containerWidth - 80} />
              </div>
            )}
          </div>
        </motion.main>
        <AIPanel isOpen={isAIPanelOpen} cvData={cvData} />
      </div>
    </div>
  );
}
