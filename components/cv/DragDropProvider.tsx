'use client';

import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { useCVStore } from '@/store/cvStore';

interface DragDropProviderProps {
  children: React.ReactNode;
}

export function DragDropProvider({ children }: DragDropProviderProps) {
  const reorderSkills = useCVStore((state) => state.reorderSkills);
  const reorderExperiences = useCVStore((state) => state.reorderExperiences);
  const reorderEducation = useCVStore((state) => state.reorderEducation);
  const reorderProjects = useCVStore((state) => state.reorderProjects);

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const { source, destination, type } = result;

    switch (type) {
      case 'skills':
        reorderSkills(source.index, destination.index);
        break;
      case 'experiences':
        reorderExperiences(source.index, destination.index);
        break;
      case 'education':
        reorderEducation(source.index, destination.index);
        break;
      case 'projects':
        reorderProjects(source.index, destination.index);
        break;
    }
  };

  return <DragDropContext onDragEnd={onDragEnd}>{children}</DragDropContext>;
}
