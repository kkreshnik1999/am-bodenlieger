import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: ElementType;
  tone?: "default" | "soft" | "dark";
};

const toneStyles = {
  default: "bg-background text-text",
  soft: "bg-surface-soft text-text",
  dark: "bg-dark text-background",
} as const;

export function Section({
  children,
  className,
  id,
  as: Component = "section",
  tone = "default",
}: SectionProps) {
  return (
    <Component
      id={id}
      className={cn(
        "py-[var(--section-y)] md:py-[var(--section-y-md)] lg:py-[var(--section-y-lg)]",
        toneStyles[tone],
        className,
      )}
    >
      {children}
    </Component>
  );
}
