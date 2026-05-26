import { CVData } from '../core/cv.types';

export interface RenderNode {
  type: string;
  props: Record<string, any>;
  children: RenderNode[];
}

export interface RenderTree {
  root: RenderNode;
}

export interface LayoutBox {
  node: RenderNode;
  x: number;
  y: number;
  width: number;
  height: number;
  children: LayoutBox[];
}

export interface TemplateSection {
  id: string;
  title?: string;
  dataPath: keyof CVData | string;
}

export interface Template {
  id: string;
  name: string;
  sections: TemplateSection[];
}
