'use client';

import { useState } from 'react';
import { Droppable } from '@hello-pangea/dnd';
import { DraggableItem } from '../DraggableItem';
import { FiStar, FiPlus } from 'react-icons/fi';

interface SkillsSectionProps {
  skills: string[];
  onAddSkill: (skill: string) => void;
  onRemoveSkill: (index: number) => void;
}

export function SkillsSection({ skills, onAddSkill, onRemoveSkill }: SkillsSectionProps) {
  const [newSkill, setNewSkill] = useState('');

  const handleAdd = () => {
    if (newSkill.trim()) {
      onAddSkill(newSkill.trim());
      setNewSkill('');
    }
  };

  return (
    <div className="mt-6">
      <h3 className="font-semibold flex items-center gap-1"><FiStar className="text-primary" /> المهارات (اسحب لإعادة الترتيب)</h3>
      <Droppable droppableId="skills" type="skills">
        {(provided) => (
          <div {...provided.droppableProps} ref={provided.innerRef} className="mt-2 space-y-2">
            {skills.map((skill, index) => (
              <DraggableItem key={skill} id={skill} index={index} onRemove={() => onRemoveSkill(index)}>
                <div className="flex items-center gap-2">
                  <span className="flex-1">{skill}</span>
                </div>
              </DraggableItem>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
      <div className="flex gap-2 mt-3">
        <input
          type="text"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="أضف مهارة جديدة"
          className="input-modern flex-1"
          aria-label="مهارة جديدة"
        />
        <button onClick={handleAdd} className="bg-primary text-white px-4 rounded-xl hover:bg-primary-dark transition" aria-label="إضافة مهارة">
          <FiPlus />
        </button>
      </div>
    </div>
  );
}
