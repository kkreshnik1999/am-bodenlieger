import type { Transition, Variants } from "framer-motion";

export const easeOutExpo: Transition = {
  duration: 0.75,
  ease: [0.22, 1, 0.36, 1],
};

export const easeOutSoft: Transition = {
  duration: 0.55,
  ease: [0.22, 1, 0.36, 1],
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 1, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: easeOutExpo,
  },
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.04,
    },
  },
};

export const heroTextVariants: Variants = {
  // Avoid opacity: 0 so first paint never looks blank if motion stalls.
  hidden: { opacity: 1, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export const clipRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    clipPath: "inset(12% 12% 12% 12%)",
    scale: 1.04,
  },
  visible: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    scale: 1,
    transition: {
      duration: 1.05,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const maskRevealVariants: Variants = {
  hidden: { y: "110%" },
  visible: {
    y: "0%",
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const pageTransitionVariants: Variants = {
  // Keep opacity at 1 so a stalled animation can never blank the first paint.
  initial: { opacity: 1, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 1,
    transition: { duration: 0.15 },
  },
};
