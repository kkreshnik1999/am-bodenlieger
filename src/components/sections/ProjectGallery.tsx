"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  projectCategories,
  projects,
  projectsDisclaimer,
} from "@/data/projects";
import type { ProjectCategory, ProjectItem } from "@/types";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils";

type FilterId = ProjectCategory | "alle";

export function ProjectGallery() {
  const [filter, setFilter] = useState<FilterId>("alle");
  const [activeId, setActiveId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filtered = useMemo(
    () =>
      filter === "alle"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  );

  const activeIndex = useMemo(
    () => filtered.findIndex((project) => project.id === activeId),
    [activeId, filtered],
  );

  const active: ProjectItem | null =
    activeIndex >= 0 ? (filtered[activeIndex] ?? null) : null;

  const close = useCallback(() => setActiveId(null), []);

  const showPrevious = useCallback(() => {
    if (filtered.length === 0 || activeIndex < 0) return;
    const nextIndex = (activeIndex - 1 + filtered.length) % filtered.length;
    setActiveId(filtered[nextIndex]?.id ?? null);
  }, [activeIndex, filtered]);

  const showNext = useCallback(() => {
    if (filtered.length === 0 || activeIndex < 0) return;
    const nextIndex = (activeIndex + 1) % filtered.length;
    setActiveId(filtered[nextIndex]?.id ?? null);
  }, [activeIndex, filtered]);

  useEffect(() => {
    if (!active) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active, close, showNext, showPrevious]);

  return (
    <div>
      <FadeIn>
        <p className="max-w-3xl text-sm leading-relaxed text-text-muted">
          {projectsDisclaimer}
        </p>
      </FadeIn>

      <FadeIn className="mt-10" delay={0.05}>
        <div
          className="flex flex-wrap gap-x-6 gap-y-3 border-b border-border"
          role="tablist"
          aria-label="Projektkategorien"
        >
          {projectCategories.map((category) => {
            const selected = filter === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(category.id)}
                className={cn(
                  "border-b px-1 pb-2 text-sm tracking-[0.04em] transition-colors duration-300",
                  selected
                    ? "border-wood text-dark"
                    : "border-transparent text-text-muted hover:text-dark",
                )}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </FadeIn>

      <LayoutGroup>
        <motion.div
          layout
          className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? undefined : { opacity: 0, y: 12 }
                }
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mb-5 break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setActiveId(project.id)}
                  className="group block w-full overflow-hidden bg-dark/5 text-left"
                  aria-label={`${project.title} vergrößern`}
                >
                  <div
                    className={cn(
                      "relative overflow-hidden",
                      project.category === "fischgraet"
                        ? "aspect-[3/4]"
                        : "aspect-[4/3]",
                    )}
                  >
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/55 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-[0.6875rem] uppercase tracking-[0.18em] text-beige">
                        {project.style}
                      </p>
                      <h2 className="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-background">
                        {project.title}
                      </h2>
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>

      {filtered.length === 0 ? (
        <p className="mt-10 text-sm text-text-muted">
          Für diese Kategorie sind derzeit keine Stilbeispiele hinterlegt.
        </p>
      ) : null}

      <AnimatePresence>
        {active ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-dark/80 p-4 backdrop-blur-sm sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            onClick={close}
          >
            <motion.div
              className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden border border-white/10 bg-dark"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: 12, scale: 0.985 }
              }
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="absolute right-3 top-3 z-10 flex gap-2 sm:right-4 sm:top-4">
                <button
                  type="button"
                  onClick={showPrevious}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-dark/50 text-background transition-colors hover:bg-white/10"
                  aria-label="Vorheriges Bild"
                >
                  <ChevronLeft size={18} strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-dark/50 text-background transition-colors hover:bg-white/10"
                  aria-label="Nächstes Bild"
                >
                  <ChevronRight size={18} strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={close}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-dark/50 text-background transition-colors hover:bg-white/10"
                  aria-label="Schließen"
                >
                  <X size={18} strokeWidth={1.75} />
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  className="relative aspect-[16/10] w-full bg-dark"
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <Image
                    src={active.image.src}
                    alt={active.image.alt}
                    fill
                    sizes="100vw"
                    className="object-cover"
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              <div className="border-t border-white/10 p-5 sm:p-7">
                <p className="text-xs uppercase tracking-[0.18em] text-beige">
                  Stilbeispiel · {active.style}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-background">
                  {active.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-background/70">
                  {active.description}
                </p>
                <p className="mt-4 text-xs text-background/45">
                  {activeIndex + 1} / {filtered.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
