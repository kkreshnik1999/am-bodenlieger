"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";
import { siteConfig } from "@/data/site";

const STORAGE_KEY = "am-bodenleger-entered";

function subscribe() {
  return () => undefined;
}

function getSessionEntered(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function markEntered() {
  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // Ignore storage failures.
  }
}

/**
 * Brief, non-blocking logo reveal on first visit of a session.
 * Skipped entirely when reduced motion is preferred.
 */
export function PageEntrance() {
  const prefersReducedMotion = useReducedMotion();
  const alreadyEntered = useSyncExternalStore(
    subscribe,
    getSessionEntered,
    () => true,
  );
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || alreadyEntered) return;

    markEntered();
    const showId = window.requestAnimationFrame(() => setVisible(true));
    const hideId = window.setTimeout(() => setVisible(false), 980);

    return () => {
      window.cancelAnimationFrame(showId);
      window.clearTimeout(hideId);
    };
  }, [alreadyEntered, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden
        >
          <motion.div
            className="flex items-baseline gap-1.5 tracking-[-0.04em]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-2xl font-semibold text-dark sm:text-3xl">
              AM.
            </span>
            <span className="text-2xl font-medium tracking-[0.08em] text-dark/85 sm:text-3xl">
              BODENLEGER
            </span>
          </motion.div>
          <span className="sr-only">{siteConfig.name}</span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
