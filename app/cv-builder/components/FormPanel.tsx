'use client';

import { useCVStore } from '@/store/cvStore';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { SkillsSection } from '@/components/cv/sections/SkillsSection';
import { ExperienceSection } from '@/components/cv/sections/ExperienceSection';
import { EducationSection } from '@/components/cv/sections/EducationSection';
import { ProjectsSection } from '@/components/cv/sections/ProjectsSection';

export function FormPanel() {
  const {
    fullName, title, email, phone, location, summary,
    skills, experiences, education, projects,
    setFullName, setTitle, setEmail, setPhone, setLocation, setSummary,
    addSkill, removeSkill,
    addExperience, updateExperience, removeExperience,
    addEducation, updateEducation, removeEducation,
    addProject, updateProject, removeProject,
  } = useCVStore();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input type="text" placeholder="الاسم الكامل" value={fullName} onChange={e => setFullName(e.target.value)} className="input-modern dark:bg-gray-700 dark:text-white dark:border-gray-600" />
        <input type="text" placeholder="المسمى الوظيفي" value={title} onChange={e => setTitle(e.target.value)} className="input-modern dark:bg-gray-700 dark:text-white dark:border-gray-600" />
        <input type="email" placeholder="البريد الإلكتروني" value={email} onChange={e => setEmail(e.target.value)} className="input-modern dark:bg-gray-700 dark:text-white dark:border-gray-600" />
        <input type="tel" placeholder="رقم الهاتف" value={phone} onChange={e => setPhone(e.target.value)} className="input-modern dark:bg-gray-700 dark:text-white dark:border-gray-600" />
        <input type="text" placeholder="الموقع" value={location} onChange={e => setLocation(e.target.value)} className="input-modern dark:bg-gray-700 dark:text-white dark:border-gray-600" />
      </div>
      <textarea placeholder="الملخص الاحترافي" rows={4} value={summary} onChange={e => setSummary(e.target.value)} className="input-modern mt-4 dark:bg-gray-700 dark:text-white dark:border-gray-600" />

      <ErrorBoundary fallback={<div className="text-red-500 p-2">حدث خطأ في قسم المهارات</div>}>
        <SkillsSection skills={skills} onAddSkill={addSkill} onRemoveSkill={removeSkill} />
      </ErrorBoundary>

      <ErrorBoundary fallback={<div className="text-red-500 p-2">حدث خطأ في قسم الخبرات</div>}>
        <ExperienceSection experiences={experiences} onUpdate={updateExperience} onRemove={removeExperience} onAdd={addExperience} />
      </ErrorBoundary>

      <ErrorBoundary fallback={<div className="text-red-500 p-2">حدث خطأ في قسم التعليم</div>}>
        <EducationSection education={education} onUpdate={updateEducation} onRemove={removeEducation} onAdd={addEducation} />
      </ErrorBoundary>

      <ErrorBoundary fallback={<div className="text-red-500 p-2">حدث خطأ في قسم المشاريع</div>}>
        <ProjectsSection projects={projects} onUpdate={updateProject} onRemove={removeProject} onAdd={addProject} />
      </ErrorBoundary>
    </div>
  );
}
