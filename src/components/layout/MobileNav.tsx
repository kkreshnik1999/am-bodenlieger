"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
  pathname: string;
};

export function MobileNav({ open, onClose, pathname }: MobileNavProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-navigation"
          className="fixed inset-x-0 top-[4.75rem] bottom-0 z-40 border-t border-border bg-background/98 backdrop-blur-xl lg:hidden"
          initial={
            prefersReducedMotion ? false : { opacity: 0, y: -16 }
          }
          animate={{ opacity: 1, y: 0 }}
          exit={
            prefersReducedMotion
              ? undefined
              : { opacity: 0, y: -10 }
          }
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          <nav
            className="flex h-full flex-col overflow-y-auto overscroll-contain px-5 pb-8 pt-4 sm:px-8"
            aria-label="Mobile Navigation"
          >
            <ul className="flex flex-col">
              {siteConfig.navigation.map((item, index) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                return (
                  <motion.li
                    key={item.href}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -16 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.06 + index * 0.045,
                      duration: 0.38,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "block border-b border-border py-5 font-display text-[2rem] tracking-[-0.02em] transition-colors duration-300",
                        active
                          ? "text-dark"
                          : "text-text-muted hover:text-dark",
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div
              className="mt-auto pt-8"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.4 }}
            >
              <Button
                href="/kontakt"
                size="lg"
                className="w-full"
                withArrow
                onClick={onClose}
              >
                Angebot anfordern
              </Button>
            </motion.div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
