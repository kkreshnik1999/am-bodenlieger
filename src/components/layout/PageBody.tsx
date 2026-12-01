"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const pageMap: Record<string, string> = {
  "/": "home",
  "/about": "about",
  "/services": "services",
  "/projekte": "projekte",
  "/contact": "contact",
  "/booking": "booking",
  "/service-area": "service-area",
  "/privacy-policy": "privacy-policy",
};

export function PageBody() {
  const pathname = usePathname();

  useEffect(() => {
    const key = pageMap[pathname] ?? pageMap[pathname.replace(/\/$/, "")] ?? "";
    if (key) {
      document.body.dataset.page = key;
    } else {
      delete document.body.dataset.page;
    }
  }, [pathname]);

  return null;
}