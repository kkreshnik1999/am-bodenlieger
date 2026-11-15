"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  tone?: "dark" | "light";
};

export function Logo({ className, tone = "dark" }: LogoProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-baseline gap-2",
        className,
      )}
      aria-label={`${siteConfig.name} – Startseite`}
    >
      <motion.span
        className={cn(
          "inline-flex items-baseline gap-2",
          prefersReducedMotion ? "" : "will-change-transform",
        )}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.04 }}
      >
        <span
          className={cn(
            "font-display text-[1.35rem] tracking-[-0.02em] sm:text-[1.5rem]",
            tone === "light" ? "text-background" : "text-dark",
          )}
        >
          AM.
        </span>
        <span
          className={cn(
            "text-[0.72rem] font-medium uppercase tracking-[0.22em] transition-colors duration-300 sm:text-[0.78rem]",
            tone === "light"
              ? "text-background/75 group-hover:text-beige"
              : "text-dark/65 group-hover:text-wood",
          )}
        >
          Bodenleger
        </span>
      </motion.span>
    </Link>
  );
}
