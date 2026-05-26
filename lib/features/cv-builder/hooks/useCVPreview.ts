import { useMemo, useState, useEffect, useRef } from 'react';
import { useCVBuilderStore } from '@/lib/resume/store/cv-builder.store';
import { getTemplate } from '@/lib/resume/templates/registry';
import { RenderEngine } from '@/lib/resume/engine/render.engine';

export function useCVPreview(selectedTemplateId: string | null) {
  const cvData = useCVBuilderStore((state) => state.cvData);
  const [containerWidth, setContainerWidth] = useState(800);
  const containerRef = useRef<HTMLDivElement>(null);

  const template = selectedTemplateId ? getTemplate(selectedTemplateId) : null;
  const renderTree = useMemo(() => {
    if (!cvData || !template) return null;
    return RenderEngine.buildRenderTree(cvData, template);
  }, [cvData, template]);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  return { renderTree, containerWidth, containerRef };
}
