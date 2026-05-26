/**
 * Render Tree is an intermediate representation between CV data and UI/PDF
 */
export interface RenderNode {
  type: 'root' | 'section' | 'grid' | 'column' | 'text' | 'list' | 'image' | 'spacer';
  props: Record<string, any>;
  children?: RenderNode[];
  style?: Record<string, any>;
}

export interface RenderTree {
  nodes: RenderNode[];
  theme: any;
  layout: any;
}
