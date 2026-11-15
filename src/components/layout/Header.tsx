"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";
import { MobileNav } from "./MobileNav";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const isHome = pathname === "/";
  const overHero = isHome && !scrolled && !mobileOpen;

  if (pathname !== menuPath) {
    setMenuPath(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          overHero
            ? "border-transparent bg-transparent"
            : "border-border/60 bg-background/90 backdrop-blur-xl",
        )}
      >
        <Container className="flex h-[4.75rem] items-center justify-between lg:h-[5.5rem]">
          <Logo tone={overHero ? "light" : "dark"} />

          <nav
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1 lg:flex"
            aria-label="Hauptnavigation"
          >
            {siteConfig.navigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group relative px-3.5 py-2 text-[0.78rem] tracking-[0.08em] uppercase transition-colors duration-300 xl:px-4",
                    overHero
                      ? active
                        ? "text-background"
                        : "text-background/60 hover:text-background"
                      : active
                        ? "text-dark"
                        : "text-text-muted hover:text-dark",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-3.5 bottom-1 h-px origin-left scale-x-0 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] xl:inset-x-4",
                      overHero ? "bg-beige" : "bg-wood",
                      active ? "scale-x-100" : "group-hover:scale-x-100",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center lg:flex">
            <Link
              href="/kontakt"
              className={cn(
                "text-[0.78rem] uppercase tracking-[0.1em] transition-colors",
                overHero
                  ? "text-background/80 hover:text-background"
                  : "text-dark/75 hover:text-dark",
              )}
            >
              <span className="border-b border-current/30 pb-0.5 transition-colors hover:border-current/70">
                Angebot anfordern
              </span>
            </Link>
          </div>

          <button
            type="button"
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center border transition-all duration-300 lg:hidden",
              overHero
                ? "border-white/20 text-background hover:bg-white/[0.06]"
                : "border-dark/10 text-dark hover:bg-dark/[0.03]",
            )}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? (
              <X size={18} strokeWidth={1.5} />
            ) : (
              <Menu size={18} strokeWidth={1.5} />
            )}
          </button>
        </Container>
      </header>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
