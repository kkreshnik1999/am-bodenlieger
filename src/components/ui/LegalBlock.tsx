import type { ReactNode } from "react";

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-4 border-t border-border pt-10 first:border-t-0 first:pt-0">
      <h2 className="font-display text-[1.65rem] tracking-[-0.02em] text-dark sm:text-[1.85rem]">
        {title}
      </h2>
      <div className="space-y-4 text-sm leading-[1.8] text-text-muted sm:text-base">
        {children}
      </div>
    </section>
  );
}

export function LegalSubheading({ children }: { children: ReactNode }) {
  return (
    <h3 className="pt-2 text-sm font-semibold tracking-[-0.01em] text-dark sm:text-base">
      {children}
    </h3>
  );
}

export function LegalPending({ children }: { children: ReactNode }) {
  return (
    <span className="italic text-text-muted/80">{children}</span>
  );
}
