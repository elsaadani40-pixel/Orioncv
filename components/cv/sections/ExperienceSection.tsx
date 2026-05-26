'use client';

import { Droppable } from '@hello-pangea/dnd';
import { DraggableItem } from '../DraggableItem';
import { FiTrendingUp, FiPlus } from 'react-icons/fi';
import type { Experience } from '@/types/cv';

interface ExperienceSectionProps {
  experiences: Experience[];
  onUpdate: (id: string, field: keyof Experience, value: string) => void;
  onRemove: (id: string) => void;
  onAdd: () => void;
}

export function ExperienceSection({ experiences, onUpdate, onRemove, onAdd }: ExperienceSectionProps) {
  return (
    <div className="mt-6">
      <h3 className="font-semibold flex items-center gap-1"><FiTrendingUp className="text-primary" /> الخبرات المهنية (اسحب)</h3>
      <Droppable droppableId="experiences" type="experiences">
        {(provided) => (
          <div {...provided.droppableProps} ref={provided.innerRef} className="mt-2 space-y-3">
            {experiences.map((exp, index) => (
              <DraggableItem key={exp.id} id={exp.id} index={index} onRemove={() => onRemove(exp.id)}>
                <input
                  type="text"
                  placeholder="المسمى الوظيفي"
                  value={exp.title}
                  onChange={(e) => onUpdate(exp.id, 'title', e.target.value)}
                  className="input-modern text-sm mb-2"
                  aria-label="المسمى الوظيفي"
                />
                <input
                  type="text"
                  placeholder="الشركة"
                  value={exp.company}
                  onChange={(e) => onUpdate(exp.id, 'company', e.target.value)}
                  className="input-modern text-sm mb-2"
                />
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <input placeholder="من" value={exp.startDate} onChange={(e) => onUpdate(exp.id, 'startDate', e.target.value)} className="input-modern text-sm" />
                  <input placeholder="إلى" value={exp.endDate} onChange={(e) => onUpdate(exp.id, 'endDate', e.target.value)} className="input-modern text-sm" />
                </div>
                <textarea
                  placeholder="الوصف"
                  value={exp.description}
                  onChange={(e) => onUpdate(exp.id, 'description', e.target.value)}
                  rows={2}
                  className="input-modern text-sm"
                />
              </DraggableItem>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
      <button onClick={onAdd} className="mt-3 w-full border border-dashed border-gray-300 rounded-xl py-2 text-gray-500 hover:border-primary transition flex items-center justify-center gap-1">
        <FiPlus /> إضافة خبرة
      </button>
    </div>
  );
}
