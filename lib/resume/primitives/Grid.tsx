import React from 'react';
import { RenderNode } from '../engine/types';

export const Grid: React.FC<{ node: RenderNode; children: React.ReactNode }> = ({ node, children }) => {
  const columns = node.props.columns || 2;
  const gap = node.props.gap || '1rem';
  return <div style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, 1fr)`, gap }}>{children}</div>;
};
