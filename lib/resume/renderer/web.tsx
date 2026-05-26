import React, { useMemo } from 'react';
import { RenderNode } from '../engine/types';
import { LayoutEngine } from '../engine/layout.engine';
import { StyleEngine } from '../engine/style.engine';
import { Text, Grid, Stack, Section, Badge, Timeline, Image } from '../primitives';

const componentMap: Record<string, React.ComponentType<any>> = { Text, Grid, Stack, Section, Badge, Timeline, Image };

export const WebRenderer: React.FC<{ node: RenderNode }> = ({ node }) => {
  const a4Width = 794;
  const a4Height = 1123;
  const layout = useMemo(() => LayoutEngine.compute(node, { width: a4Width - 80, height: a4Height - 80 }), [node]);

  const renderLayout = (box: any): React.ReactNode => {
    const Component = componentMap[box.node.type];
    if (!Component) return null;
    const style = StyleEngine.getStyles(box.node);
    const children = box.children.map((child: any) => renderLayout(child));
    return <Component node={box.node} style={{ position: 'relative', left: box.x, top: box.y, width: box.width, ...style }}>{children}</Component>;
  };

  return (
    <div className="flex justify-center items-center bg-neutral-100 dark:bg-neutral-900/60 p-8 min-h-screen">
      <div style={{ width: a4Width, height: a4Height, padding: '40px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)' }} className="relative bg-white text-zinc-900 border border-neutral-200 dark:border-neutral-800 rounded-sm overflow-hidden">
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>{renderLayout(layout)}</div>
      </div>
    </div>
  );
};
