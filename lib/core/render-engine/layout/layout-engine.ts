import { LayoutDefinition } from '../contracts/plugin.contract';
import { RenderNode } from '../contracts/render-tree.contract';

export class LayoutEngine {
  static applyLayout(nodes: RenderNode[], layout: LayoutDefinition): RenderNode[] {
    if (layout.type === 'grid') {
      return this.createGridLayout(nodes, layout);
    } else if (layout.type === 'columns') {
      return this.createColumnsLayout(nodes, layout);
    } else if (layout.type === 'sidebar') {
      return this.createSidebarLayout(nodes, layout);
    }
    return nodes;
  }

  private static createGridLayout(nodes: RenderNode[], layout: LayoutDefinition): RenderNode[] {
    const columns = layout.columns || 1;
    const gap = layout.gap || 16;
    // Wrap children in a grid container
    const gridNode: RenderNode = {
      type: 'grid',
      props: { columns, gap },
      children: nodes,
    };
    return [gridNode];
  }

  private static createColumnsLayout(nodes: RenderNode[], layout: LayoutDefinition): RenderNode[] {
    const columns = layout.columns || 2;
    const columnNodes: RenderNode[] = [];
    for (let i = 0; i < columns; i++) {
      columnNodes.push({
        type: 'column',
        props: { index: i },
        children: [],
      });
    }
    // Distribute nodes evenly
    nodes.forEach((node, idx) => {
      const colIdx = idx % columns;
      columnNodes[colIdx].children!.push(node);
    });
    return columnNodes;
  }

  private static createSidebarLayout(nodes: RenderNode[], layout: LayoutDefinition): RenderNode[] {
    const sidebarPosition = layout.sidebarPosition || 'left';
    const order = layout.order || [];
    // Simplified: separate main and sidebar
    const sidebarNode: RenderNode = { type: 'column', props: { role: 'sidebar' }, children: [] };
    const mainNode: RenderNode = { type: 'column', props: { role: 'main' }, children: [] };
    // Logic to assign sections based on order (not fully implemented for brevity)
    // In production, you'd map section IDs.
    return [sidebarNode, mainNode];
  }
}
