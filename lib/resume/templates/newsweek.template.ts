import { Template } from '../engine/types';

export const newsweekTemplate: Template = {
  id: 'newsweek',
  name: 'Newsweek Style',
  sections: [
    { id: 'header', dataPath: 'personal', title: null },
    { id: 'skills', dataPath: 'skills', title: 'Core Skills' },
    { id: 'experience', dataPath: 'experience', title: 'Work Experience' },
    { id: 'education', dataPath: 'education', title: 'Education' },
    { id: 'projects', dataPath: 'projects', title: 'Projects' },
  ],
};
