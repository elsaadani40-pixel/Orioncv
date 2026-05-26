import React from 'react';
import { StyleEngine } from '../engine/style.engine';

export const Text: React.FC<{ node: any; children?: React.ReactNode }> = ({ node, children }) => {
  const styles = StyleEngine.getStyles(node);
  const as = node.props.as || 'p';
  const content = node.props.content || children;
  return React.createElement(as, { style: styles, className: node.props.className }, content);
};
