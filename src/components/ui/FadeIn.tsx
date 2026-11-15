"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import {
  fadeInVariants,
  fadeUpVariants,
  maskRevealVariants,
  staggerContainerVariants,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "none";
  once?: boolean;
  amount?: number;
} & Omit<HTMLMotionProps<"div">, "children" | "className">;

export function FadeIn({
  children,
  className,
  delay = 0,
  direction = "up",
  once = true,
  amount = 0.2,
  ...props
}: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();
  const variants = direction === "up" ? fadeUpVariants : fadeInVariants;

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount, margin: "0px 0px -8% 0px" }}
      variants={variants}
      transition={{ delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  once?: boolean;
  amount?: number;
};

export function Stagger({
  children,
  className,
  once = true,
  amount = 0.15,
}: StaggerProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount, margin: "0px 0px -6% 0px" }}
      variants={staggerContainerVariants}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={fadeUpVariants}>
      {children}
    </motion.div>
  );
}

type TextRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "span" | "h1" | "h2" | "h3" | "p";
};

/** Soft text mask reveal — restrained and performant. */
export function TextReveal({
  children,
  className,
  delay = 0,
  as = "div",
}: TextRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const MotionTag = motion[as];

  if (prefersReducedMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <div className={cn("overflow-hidden", className)}>
      <MotionTag
        className="block will-change-transform"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={maskRevealVariants}
        transition={{ delay }}
      >
        {children}
      </MotionTag>
    </div>
  );
}
