import { Template } from '../engine/types';

export const modernTemplate: Template = {
  id: 'modern',
  name: 'Modern',
  sections: [
    { id: 'header', dataPath: 'personal', title: null },
    { id: 'skills', dataPath: 'skills', title: 'Technical Skills' },
    { id: 'experience', dataPath: 'experience', title: 'Experience' },
  ],
};
