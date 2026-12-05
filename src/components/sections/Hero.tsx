"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { homepageContent } from "@/data/homepage";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { heroTextVariants } from "@/lib/motion";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { hero } = homepageContent;

  return (
    <section className="relative flex min-h-[90vh] items-end overflow-hidden md:min-h-[94vh] lg:min-h-screen">
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={prefersReducedMotion ? false : { scale: 1.06, opacity: 0.88 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_42%]"
          />
        </motion.div>

        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,19,18,0.78)_0%,rgba(18,19,18,0.45)_48%,rgba(18,19,18,0.22)_100%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,19,18,0.4)_0%,transparent_32%,rgba(18,19,18,0.58)_100%)]"
          aria-hidden
        />
      </div>

      <Container className="relative z-10 w-full pb-20 pt-32 md:pb-28 md:pt-40 lg:pb-32">
        <div className="max-w-4xl">
          <motion.p
            className="mb-7 text-[0.6875rem] font-medium uppercase tracking-[0.32em] text-beige sm:mb-8 sm:text-xs"
            custom={0.16}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            variants={heroTextVariants}
          >
            {hero.eyebrow}
          </motion.p>

          <h1 className="font-display max-w-[18ch] text-[2.65rem] text-background sm:text-6xl md:text-7xl lg:text-[5.25rem] lg:leading-[0.98]">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                custom={0.26}
                initial={prefersReducedMotion ? false : "hidden"}
                animate="visible"
                variants={heroTextVariants}
              >
                {hero.titleLine1}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                custom={0.36}
                initial={prefersReducedMotion ? false : "hidden"}
                animate="visible"
                variants={heroTextVariants}
              >
                {hero.titleLine2}
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="mt-8 max-w-md text-[0.95rem] leading-[1.75] text-background/72 sm:mt-9 sm:text-lg sm:leading-[1.7]"
            custom={0.48}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            variants={heroTextVariants}
          >
            {hero.description}
          </motion.p>

          <motion.div
            className="mt-11 flex w-full max-w-full flex-col items-start gap-5 sm:mt-12 sm:flex-row sm:items-center sm:gap-8"
            custom={0.6}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            variants={heroTextVariants}
          >
            <Button
              href={hero.primaryCta.href}
              size="lg"
              variant="light"
              withArrow
            >
              {hero.primaryCta.label}
            </Button>
            <Link
              href={hero.secondaryCta.href}
              className="group inline-flex items-center gap-2 text-sm tracking-[0.06em] text-background/75 transition-colors hover:text-background"
            >
              <span className="border-b border-background/35 pb-0.5 transition-colors group-hover:border-background/80">
                {hero.secondaryCta.label}
              </span>
            </Link>
          </motion.div>
        </div>
      </Container>

      <motion.a
        href="#leistungen"
        className="absolute bottom-8 right-6 z-10 hidden h-14 w-px bg-background/35 md:right-12 md:block lg:right-16"
        initial={prefersReducedMotion ? false : { opacity: 0, scaleY: 0.4 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ delay: 1.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "top" }}
        aria-label="Zu den Leistungen scrollen"
      />
    </section>
  );
}
