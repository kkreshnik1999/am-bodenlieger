import type { ReactNode } from "react";
import { GlobalLightbox } from "@/components/ui/GlobalLightbox";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { PageBody } from "./PageBody";
import { SkipToContent } from "./SkipToContent";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <>
      <SkipToContent />
      <PageBody />
      <Header />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <GlobalLightbox />
    </>
  );
}