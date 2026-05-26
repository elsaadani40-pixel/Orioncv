import { ThemeTokens } from '../contracts/theme.contract';
import { RenderNode } from '../contracts/render-tree.contract';

export class StyleEngine {
  static applyTheme(nodes: RenderNode[], theme: ThemeTokens): RenderNode[] {
    return nodes.map(node => this.applyToNode(node, theme));
  }

  private static applyToNode(node: RenderNode, theme: ThemeTokens): RenderNode {
    const style = this.getBaseStyle(node.type, theme);
    return {
      ...node,
      style: { ...style, ...node.style },
      children: node.children?.map(child => this.applyToNode(child, theme)),
    };
  }

  private static getBaseStyle(type: string, theme: ThemeTokens): Record<string, any> {
    switch (type) {
      case 'root':
        return { fontFamily: theme.fontFamily.body, color: theme.text.primary, backgroundColor: theme.background };
      case 'section':
        return { marginBottom: theme.spacing.section };
      case 'text':
        return { fontSize: theme.fontSize.body, lineHeight: 1.5 };
      case 'grid':
        return { display: 'grid', gap: 16 };
      default:
        return {};
    }
  }
}
