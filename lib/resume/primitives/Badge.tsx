import React from 'react';
import { RenderNode } from '../engine/types';

export const Badge: React.FC<{ node: RenderNode; children: React.ReactNode }> = ({ node, children }) => {
  return <span style={{ background: '#f1f5f9', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem' }}>{children}</span>;
};
