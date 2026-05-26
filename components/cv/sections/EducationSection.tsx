'use client';

import { FiPlus, FiTrash2 } from 'react-icons/fi';

interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
}

interface EducationSectionProps {
  education: EducationItem[];
  onUpdate: (id: string, field: keyof EducationItem, value: string) => void;
  onRemove: (id: string) => void;
  onAdd: () => void;
}

export function EducationSection({ education, onUpdate, onRemove, onAdd }: EducationSectionProps) {
  return (
    <div className="mt-6">
      <h3 className="font-semibold text-gray-800 dark:text-white mb-3">التعليم</h3>
      {education.map((edu) => (
        <div key={edu.id} className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl mb-3">
          <div className="flex justify-end mb-2">
            <button onClick={() => onRemove(edu.id)} className="text-red-500 hover:text-red-700">
              <FiTrash2 />
            </button>
          </div>
          <input
            type="text"
            placeholder="الشهادة (مثال: بكالوريوس علوم حاسب)"
            value={edu.degree}
            onChange={(e) => onUpdate(edu.id, 'degree', e.target.value)}
            className="input-modern mb-2"
          />
          <input
            type="text"
            placeholder="الجامعة / المؤسسة"
            value={edu.institution}
            onChange={(e) => onUpdate(edu.id, 'institution', e.target.value)}
            className="input-modern mb-2"
          />
          <input
            type="text"
            placeholder="سنة التخرج"
            value={edu.year}
            onChange={(e) => onUpdate(edu.id, 'year', e.target.value)}
            className="input-modern"
          />
        </div>
      ))}
      <button onClick={onAdd} className="w-full border border-dashed border-gray-300 rounded-xl py-2 text-gray-500 hover:border-primary transition">
        <FiPlus className="inline ml-1" /> إضافة شهادة
      </button>
    </div>
  );
}
