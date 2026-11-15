import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  inverted?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  inverted = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "eyebrow mb-6",
            inverted ? "text-beige" : "text-wood",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-display text-[2.15rem] sm:text-4xl md:text-5xl lg:text-[3.35rem] lg:leading-[1.05]",
          inverted ? "text-background" : "text-dark",
        )}
      >
        {title}
      </h2>
      {description ? (
        <div
          className={cn(
            "mt-6 max-w-xl text-[0.975rem] leading-[1.8] sm:text-lg",
            inverted ? "text-background/65" : "text-text-muted",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </div>
      ) : null}
    </div>
  );
}
