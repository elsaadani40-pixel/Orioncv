'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

export const fadeUpVariants = {
  initial: { opacity: 0, y: 24 },
  animate: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1], // كيرف تسارع سلس مريح للعين
      delay: custom,
    },
  }),
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

interface MotionProps extends HTMLMotionProps<'div'> {
  delay?: number;
  children: React.ReactNode;
}

export const FadeUp: React.FC<MotionProps> = ({ delay = 0, children, ...props }) => (
  <motion.div
    variants={fadeUpVariants}
    initial="initial"
    whileInView="animate"
    viewport={{ once: true, margin: '-80px' }}
    custom={delay}
    {...props}
  >
    {children}
  </motion.div>
);
