"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { ButtonSize, ButtonVariant } from "@/types";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-dark text-background hover:bg-[#232524] border border-transparent",
  secondary:
    "bg-wood text-background hover:bg-[#8d6d48] border border-transparent",
  outline:
    "bg-transparent text-dark border border-dark/18 hover:border-dark/40 hover:bg-dark/[0.02]",
  outlineLight:
    "bg-transparent text-background border border-white/30 hover:border-white/70 hover:bg-white/[0.06]",
  light: "bg-background text-dark border border-transparent hover:bg-white",
  ghost:
    "bg-transparent text-dark border border-transparent hover:bg-dark/[0.035]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-[0.8125rem] tracking-[0.04em]",
  md: "h-12 px-7 text-[0.8125rem] tracking-[0.05em]",
  lg: "h-[3.35rem] px-8 text-[0.875rem] tracking-[0.06em]",
};

type CommonProps = {
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
};

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof CommonProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  withArrow = false,
  ...props
}: ButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const isFullWidth = Boolean(className?.includes("w-full"));

  const classes = cn(
    "group/button relative inline-flex items-center justify-center gap-2.5 font-medium uppercase transition-colors duration-300 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline focus-visible:outline-[1.5px] focus-visible:outline-offset-4 focus-visible:outline-wood",
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {withArrow ? (
        <ArrowUpRight
          size={15}
          strokeWidth={1.5}
          className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
          aria-hidden
        />
      ) : null}
    </>
  );

  const motionProps = prefersReducedMotion
    ? {}
    : {
        whileHover: { y: -1 },
        whileTap: { y: 0 },
        transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] as const },
      };

  const wrapperClass = cn(isFullWidth ? "flex w-full" : "inline-flex");

  if ("href" in props && props.href) {
    const { href, ...linkProps } = props;
    return (
      <motion.div className={wrapperClass} {...motionProps}>
        <Link
          href={href}
          className={cn(classes, isFullWidth && "w-full")}
          {...linkProps}
        >
          {content}
        </Link>
      </motion.div>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <motion.div className={wrapperClass} {...motionProps}>
      <button className={cn(classes, isFullWidth && "w-full")} {...buttonProps}>
        {content}
      </button>
    </motion.div>
  );
}
