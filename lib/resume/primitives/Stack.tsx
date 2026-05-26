import React from 'react';
import { RenderNode } from '../engine/types';

export const Stack: React.FC<{ node: RenderNode; children: React.ReactNode }> = ({ node, children }) => {
  const direction = node.props.direction === 'horizontal' ? 'row' : 'column';
  const spacing = node.props.spacing || '1rem';
  return <div style={{ display: 'flex', flexDirection: direction, gap: spacing }}>{children}</div>;
};
