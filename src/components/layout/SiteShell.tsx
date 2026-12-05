import type { ReactNode } from "react";
import { PageEntrance } from "@/components/ui/PageEntrance";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { SkipToContent } from "./SkipToContent";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <>
      <SkipToContent />
      <PageEntrance />
      <Header />
      <main id="main-content" className="flex flex-1 flex-col" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
