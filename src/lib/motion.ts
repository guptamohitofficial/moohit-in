import type { Transition, Variants } from "framer-motion";

export const EASE_EXECUTIVE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const TRANSITION_DEFAULT: Transition = {
  duration: 0.55,
  ease: EASE_EXECUTIVE,
};

export const TRANSITION_FAST: Transition = {
  duration: 0.3,
  ease: EASE_EXECUTIVE,
};

export const VIEWPORT_DEFAULT = {
  once: true,
  amount: 0.15 as const,
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_DEFAULT,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_DEFAULT,
  },
};

export const lineRevealVariants: Variants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.7,
      ease: EASE_EXECUTIVE,
    },
  },
};
