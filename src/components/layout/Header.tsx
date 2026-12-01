"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { headerCallToAction, mainNavigation } from "@/data/navigation";
import { BrandMark } from "@/components/ui/BrandMark";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();

  return (
    <header className="amb-site-header">
      <div>
        <Link href="/" aria-label="AM Bodenleger – Startseite">
          <BrandMark />
        </Link>
        <nav aria-label="Hauptnavigation">
          {mainNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isActive(pathname, item.href) ? "is-active" : undefined}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <a className="amb-call" href={headerCallToAction.href}>
            {headerCallToAction.label}
          </a>
        </nav>
      </div>
    </header>
  );
}