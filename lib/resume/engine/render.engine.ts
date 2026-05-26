import { CVData } from '../core/cv.types';
import { RenderNode, Template } from './types';
import { SectionRegistry } from './section.registry';

export class RenderEngine {
  static buildRenderTree(cvData: CVData, template: Template): RenderNode {
    const sectionNodes: RenderNode[] = [];
    for (const sectionDef of template.sections) {
      const data = this.resolveData(cvData, sectionDef.dataPath);
      const node = SectionRegistry.buildNode(sectionDef.id, data, cvData);
      if (node) {
        const title = sectionDef.title || SectionRegistry.get(sectionDef.id)?.title;
        if (title) {
          sectionNodes.push({
            type: 'Section',
            props: { title },
            children: [node],
          });
        } else {
          sectionNodes.push(node);
        }
      }
    }
    return {
      type: 'Stack',
      props: { direction: 'vertical', spacing: '24' },
      children: sectionNodes,
    };
  }

  private static resolveData(cvData: CVData, path: string): any {
    return path.split('.').reduce((obj, key) => obj?.[key], cvData as any);
  }
}
