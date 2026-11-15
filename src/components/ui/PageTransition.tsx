"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { pageTransitionVariants } from "@/lib/motion";

type PageTransitionProps = {
  children: ReactNode;
};

/** Subtle enter animation for App Router template remounts. */
export function PageTransition({ children }: PageTransitionProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial="initial"
      animate="animate"
      variants={pageTransitionVariants}
      className="flex flex-1 flex-col"
    >
      {children}
    </motion.div>
  );
}
