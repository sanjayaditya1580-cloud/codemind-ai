import { Variants } from "framer-motion";

/**
 * Shared Framer Motion animation configurations for CODEMIND AI.
 * Designed to be subtle, fast, smooth, and respectful of reduced motion.
 */

export const transitions = {
  spring: {
    type: "spring",
    stiffness: 300,
    damping: 25,
  },
  smooth: {
    duration: 0.25,
    ease: [0.16, 1, 0.3, 1], // easeOutExpo-like curve
  },
  gentle: {
    duration: 0.4,
    ease: "easeInOut",
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: transitions.smooth,
  },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

export const slideUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitions.smooth,
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.15 },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: transitions.spring,
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.15 },
  },
};

export const hoverCard = {
  rest: { scale: 1, y: 0 },
  hover: {
    scale: 1.015,
    y: -3,
    transition: { duration: 0.2, ease: "easeOut" },
  },
};

export const mentorStateVariants: Variants = {
  idle: {
    scale: 1,
    y: [0, -3, 0],
    transition: {
      y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
    },
  },
  thinking: {
    scale: [1, 1.03, 1],
    rotate: [0, 1, -1, 0],
    transition: {
      repeat: Infinity,
      duration: 2,
      ease: "easeInOut",
    },
  },
  speaking: {
    scale: 1.02,
    y: [0, -4, 0],
    transition: {
      repeat: Infinity,
      duration: 1.6,
      ease: "easeInOut",
    },
  },
  explaining: {
    scale: 1.02,
    y: [0, -2, 0],
    transition: {
      repeat: Infinity,
      duration: 2.2,
      ease: "easeInOut",
    },
  },
  success: {
    scale: [1, 1.08, 1.02],
    y: [0, -8, 0],
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};
