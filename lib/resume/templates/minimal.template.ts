import { Template } from '../engine/types';

export const minimalTemplate: Template = {
  id: 'minimal',
  name: 'البسيط العصري (Minimalist)',
  sections: [
    { id: 'header', dataPath: 'personal', title: null },
    { id: 'experience', dataPath: 'experience', title: 'الخبرات والمهام' },
    { id: 'skills', dataPath: 'skills', title: 'المهارات' },
    { id: 'education', dataPath: 'education', title: 'التعليم' },
  ],
};
