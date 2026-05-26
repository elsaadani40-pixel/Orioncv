import { TemplatePlugin } from '../contracts/plugin.contract';
import { defaultTheme } from '../contracts/theme.contract';
import { pluginRegistry } from '../plugin/plugin-registry';

const newsweekTheme = {
  ...defaultTheme,
  primary: '#111111',
  accent: '#E63946',
  background: '#FFFFFF',
  surface: '#F4F4F4',
  text: {
    primary: '#1A1A1A',
    secondary: '#4A4A4A',
    muted: '#8E8E8E',
  },
  fontFamily: {
    heading: 'Georgia, serif',
    body: 'Arial, sans-serif',
  },
};

export const newsweekPlugin: TemplatePlugin = {
  id: 'newsweek',
  name: 'Newsweek',
  description: 'Classic magazine-style resume with bold headings',
  layout: {
    type: 'grid',
    columns: 2,
    gap: 24,
    sidebarPosition: 'left',
    order: ['personal', 'summary', 'experience', 'skills', 'education'],
  },
  sections: [
    { id: 'personal', title: 'Personal', order: 1, layout: { type: 'flex' } },
    { id: 'summary', title: 'Professional Summary', order: 2 },
    { id: 'experience', title: 'Work Experience', order: 3 },
    { id: 'skills', title: 'Skills', order: 4 },
    { id: 'education', title: 'Education', order: 5 },
    { id: 'projects', title: 'Projects', order: 6, visible: true },
    { id: 'certificates', title: 'Certificates', order: 7, visible: false },
  ],
  theme: newsweekTheme,
  rules: {
    atsOptimized: true,
    photoAllowed: false,
    maxPages: 2,
  },
  metadata: {
    author: 'Orion CV',
    version: '1.0.0',
  },
};

// Auto-register
pluginRegistry.register(newsweekPlugin);
