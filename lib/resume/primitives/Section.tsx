import React from 'react';
import { RenderNode } from '../engine/types';

export const Section: React.FC<{ node: RenderNode; children: React.ReactNode }> = ({ node, children }) => {
  const title = node.props.title;
  return (
    <section style={{ marginBottom: '1.5rem' }}>
      {title && <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', borderBottom: '2px solid #FF5E59', marginBottom: '0.75rem' }}>{title}</h2>}
      {children}
    </section>
  );
};
