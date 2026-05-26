import { Template } from '../engine/types';

export const executiveTemplate: Template = {
  id: 'executive',
  name: 'القيادي الفخم (Executive)',
  sections: [
    { id: 'header', dataPath: 'personal', title: null },
    { id: 'summary', dataPath: 'summary', title: 'الملخص التنفيذي' },
    { id: 'experience', dataPath: 'experience', title: 'المسار المهني والخبرات' },
    { id: 'skills', dataPath: 'skills', title: 'الكفاءات والقدرات الأساسية' },
    { id: 'education', dataPath: 'education', title: 'المؤهلات التعليمية' },
  ],
};
