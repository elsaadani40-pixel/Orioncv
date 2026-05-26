import React from 'react';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Container: React.FC<ContainerProps> = ({ children, className = '', ...props }) => (
  <div className={`w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 ${className}`} {...props}>
    {children}
  </div>
);
