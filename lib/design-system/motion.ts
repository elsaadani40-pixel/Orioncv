export const motionTokens = {
  duration: {
    instant: 0,
    fast: 0.15,
    normal: 0.2,
    slow: 0.3,
    slower: 0.5,
  },
  easing: {
    linear: [0, 0, 1, 1],
    in: [0.4, 0, 1, 1],
    out: [0, 0, 0.2, 1],
    inOut: [0.4, 0, 0.2, 1],
    spring: [0.34, 1.56, 0.64, 1],
  },
  spring: {
    gentle: { type: 'spring', stiffness: 200, damping: 20 },
    bouncy: { type: 'spring', stiffness: 300, damping: 12 },
    smooth: { type: 'spring', stiffness: 100, damping: 15 },
  },
  stagger: {
    children: 0.05,
  },
};

export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: motionTokens.duration.normal, ease: motionTokens.easing.out },
};

export const slideInRight = {
  initial: { x: 50, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: 50, opacity: 0 },
  transition: { duration: motionTokens.duration.fast, ease: motionTokens.easing.out },
};

export const slideInLeft = {
  initial: { x: -50, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -50, opacity: 0 },
  transition: { duration: motionTokens.duration.fast, ease: motionTokens.easing.out },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: motionTokens.duration.normal },
};

export const staggerContainer = {
  animate: {
    transition: { staggerChildren: motionTokens.stagger.children },
  },
};
