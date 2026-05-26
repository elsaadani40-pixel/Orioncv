import { Template } from '../engine/types';
import { newsweekTemplate } from './newsweek.template';
import { modernTemplate } from './modern.template';
import { executiveTemplate } from './executive.template';
import { minimalTemplate } from './minimal.template';

export const templates: Record<string, Template> = {
  newsweek: newsweekTemplate,
  modern: modernTemplate,
  executive: executiveTemplate,
  minimal: minimalTemplate,
};

export function getTemplate(id: string): Template | undefined {
  return templates[id];
}

export function getAllTemplates(): Template[] {
  return Object.values(templates);
}
