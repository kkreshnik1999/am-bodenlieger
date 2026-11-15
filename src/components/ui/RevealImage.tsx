"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { clipRevealVariants, easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

type RevealImageProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imageClassName?: string;
  zoomOnHover?: boolean;
  reveal?: "clip" | "fade";
};

export function RevealImage({
  src,
  alt,
  width,
  height,
  fill = false,
  priority = false,
  sizes,
  className,
  imageClassName,
  zoomOnHover = true,
  reveal = "clip",
}: RevealImageProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={cn("group overflow-hidden", className)}
      initial={prefersReducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25, margin: "0px 0px -8% 0px" }}
      variants={
        prefersReducedMotion
          ? undefined
          : reveal === "clip"
            ? clipRevealVariants
            : {
                hidden: { opacity: 0, y: 18 },
                visible: { opacity: 1, y: 0, transition: easeOutExpo },
              }
      }
    >
      <div
        className={cn(
          "relative h-full w-full overflow-hidden",
          fill && "absolute inset-0",
        )}
      >
        <Image
          src={src}
          alt={alt}
          {...(fill
            ? { fill: true }
            : { width: width ?? 1600, height: height ?? 1200 })}
          priority={priority}
          sizes={sizes}
          className={cn(
            "object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:will-change-transform",
            zoomOnHover && "hover-zoom",
            imageClassName,
          )}
        />
      </div>
    </motion.div>
  );
}
