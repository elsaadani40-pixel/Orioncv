import { CVData } from '../core/cv.types';
import { RenderNode } from './types';

export type SectionMapper = (data: any, cvData: CVData) => RenderNode | null;

interface RegisteredSection {
  id: string;
  title?: string;
  mapper: SectionMapper;
}

const sections: Record<string, RegisteredSection> = {};

export const SectionRegistry = {
  register(id: string, mapper: SectionMapper, title?: string): void {
    sections[id] = { id, mapper, title };
  },

  get(id: string): RegisteredSection | undefined {
    return sections[id];
  },

  buildNode(id: string, data: any, cvData: CVData): RenderNode | null {
    const section = sections[id];
    if (!section) return null;
    return section.mapper(data, cvData);
  },
};
