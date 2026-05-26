'use client';

import { FiPlus, FiTrash2 } from 'react-icons/fi';

interface ProjectItem {
  id: string;
  name: string;
  description: string;
  link?: string;
}

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onUpdate: (id: string, field: keyof ProjectItem, value: string) => void;
  onRemove: (id: string) => void;
  onAdd: () => void;
}

export function ProjectsSection({ projects, onUpdate, onRemove, onAdd }: ProjectsSectionProps) {
  return (
    <div className="mt-6">
      <h3 className="font-semibold text-gray-800 dark:text-white mb-3">المشاريع</h3>
      {projects.map((proj) => (
        <div key={proj.id} className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl mb-3">
          <div className="flex justify-end mb-2">
            <button onClick={() => onRemove(proj.id)} className="text-red-500 hover:text-red-700">
              <FiTrash2 />
            </button>
          </div>
          <input
            type="text"
            placeholder="اسم المشروع"
            value={proj.name}
            onChange={(e) => onUpdate(proj.id, 'name', e.target.value)}
            className="input-modern mb-2"
          />
          <textarea
            placeholder="وصف المشروع"
            value={proj.description}
            onChange={(e) => onUpdate(proj.id, 'description', e.target.value)}
            rows={2}
            className="input-modern mb-2"
          />
          <input
            type="url"
            placeholder="رابط المشروع (اختياري)"
            value={proj.link || ''}
            onChange={(e) => onUpdate(proj.id, 'link', e.target.value)}
            className="input-modern"
          />
        </div>
      ))}
      <button onClick={onAdd} className="w-full border border-dashed border-gray-300 rounded-xl py-2 text-gray-500 hover:border-primary transition">
        <FiPlus className="inline ml-1" /> إضافة مشروع
      </button>
    </div>
  );
}
