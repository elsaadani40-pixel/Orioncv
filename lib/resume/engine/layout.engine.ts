import { RenderNode, LayoutBox } from './types';

export class LayoutEngine {
  static compute(node: RenderNode, constraints: { width: number; height: number }): LayoutBox {
    const box: LayoutBox = {
      node,
      x: 0,
      y: 0,
      width: constraints.width,
      height: 0,
      children: [],
    };

    if (node.type === 'Stack') {
      const direction = node.props.direction || 'vertical';
      const spacing = parseFloat(node.props.spacing || '0');
      let currentOffset = 0;
      for (const child of node.children) {
        const childBox = this.compute(child, { width: constraints.width, height: constraints.height - currentOffset });
        if (direction === 'vertical') {
          childBox.x = 0;
          childBox.y = currentOffset;
          currentOffset += childBox.height + spacing;
        } else {
          childBox.x = currentOffset;
          childBox.y = 0;
          currentOffset += childBox.width + spacing;
        }
        box.children.push(childBox);
      }
      box.height = direction === 'vertical' ? currentOffset : Math.max(...box.children.map(c => c.height));
      box.width = direction === 'horizontal' ? currentOffset : Math.max(...box.children.map(c => c.width));
    } else if (node.type === 'Grid') {
      const columns = node.props.columns || 2;
      const gap = parseFloat(node.props.gap || '0');
      const colWidth = (constraints.width - (columns - 1) * gap) / columns;
      let row = 0;
      let col = 0;
      let maxHeightInRow = 0;
      let currentY = 0;
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        const childBox = this.compute(child, { width: colWidth, height: constraints.height - currentY });
        childBox.x = col * (colWidth + gap);
        childBox.y = currentY;
        box.children.push(childBox);
        maxHeightInRow = Math.max(maxHeightInRow, childBox.height);
        col++;
        if (col >= columns) {
          currentY += maxHeightInRow + gap;
          col = 0;
          maxHeightInRow = 0;
          row++;
        }
      }
      box.height = currentY + maxHeightInRow;
      box.width = constraints.width;
    } else {
      // Leaf node
      box.height = node.props.height || 20;
      box.width = node.props.width || constraints.width;
    }
    return box;
  }
}
