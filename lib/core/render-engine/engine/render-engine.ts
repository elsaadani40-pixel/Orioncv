import { CVData } from '../contracts/cv-data.contract';
import { TemplatePlugin } from '../contracts/plugin.contract';
import { RenderNode, RenderTree } from '../contracts/render-tree.contract';
import { LayoutEngine } from '../layout/layout-engine';
import { StyleEngine } from '../style/style-engine';

export class RenderEngine {
  static render(cvData: CVData, plugin: TemplatePlugin): RenderTree {
    // Step 1: Convert CV data to initial render nodes (section-based)
    const initialNodes = this.cvToNodes(cvData, plugin);
    
    // Step 2: Apply layout rules
    const layoutedNodes = LayoutEngine.applyLayout(initialNodes, plugin.layout);
    
    // Step 3: Apply theme styling
    const styledNodes = StyleEngine.applyTheme(layoutedNodes, plugin.theme);
    
    return {
      nodes: styledNodes,
      theme: plugin.theme,
      layout: plugin.layout,
    };
  }

  private static cvToNodes(cvData: CVData, plugin: TemplatePlugin): RenderNode[] {
    const nodes: RenderNode[] = [];
    const sections = plugin.sections.sort((a, b) => a.order - b.order);
    
    for (const section of sections) {
      const content = this.getSectionContent(cvData, section.id);
      if (content) {
        nodes.push({
          type: 'section',
          props: { id: section.id, title: section.title },
          children: content,
        });
      }
    }
    return nodes;
  }

  private static getSectionContent(cvData: CVData, sectionId: string): RenderNode[] | undefined {
    switch (sectionId) {
      case 'personal':
        return [
          { type: 'text', props: { text: cvData.personal.fullName, variant: 'heading' } },
          { type: 'text', props: { text: cvData.personal.title, variant: 'subheading' } },
          { type: 'text', props: { text: cvData.personal.summary, variant: 'body' } },
        ];
      case 'experience':
        return cvData.experience.map(exp => ({
          type: 'text',
          props: { text: `${exp.title} at ${exp.company} (${exp.startDate} - ${exp.endDate || 'Present'})`, variant: 'body' },
        }));
      case 'skills':
        return [{ type: 'list', props: { items: cvData.skills } }];
      case 'education':
        return cvData.education.map(edu => ({
          type: 'text',
          props: { text: `${edu.degree} - ${edu.institution} (${edu.endDate})`, variant: 'body' },
        }));
      default:
        return undefined;
    }
  }
}
