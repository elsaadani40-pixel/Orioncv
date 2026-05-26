import React from 'react';
import { RenderNode } from '../engine/types';

interface ImageProps {
  node: RenderNode;
  style?: React.CSSProperties;
}

export const Image: React.FC<ImageProps> = ({ node, style }) => {
  const src = node.props.src as string | undefined;
  const alt = node.props.alt as string || '';
  const width = node.props.width as number | undefined;
  const height = node.props.height as number | undefined;
  const className = node.props.className as string || '';

  if (!src) return null;

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={{ ...style, ...node.props.style }}
    />
  );
};
