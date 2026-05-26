import React from 'react';
import { RenderNode } from '../engine/types';

export const Timeline: React.FC<{ node: RenderNode; children: React.ReactNode }> = ({ node, children }) => {
  return <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>{children}</div>;
};
