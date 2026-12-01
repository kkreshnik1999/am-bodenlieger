import Image from "next/image";
import Link from "next/link";
import { homepageContent } from "@/data/homepage";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  const { hero } = homepageContent;

  return (
    <section className="relative flex min-h-[90vh] items-end overflow-hidden md:min-h-[94vh] lg:min-h-screen">
      <div className="absolute inset-0">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_42%]"
        />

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
          <p className="mb-7 text-[0.6875rem] font-medium uppercase tracking-[0.32em] text-beige sm:mb-8 sm:text-xs">
            {hero.eyebrow}
          </p>

          <h1 className="font-display max-w-[18ch] text-[2.65rem] text-background sm:text-6xl md:text-7xl lg:text-[5.25rem] lg:leading-[0.98]">
            <span className="block">{hero.titleLine1}</span>
            <span className="block">{hero.titleLine2}</span>
          </h1>

          <p className="mt-8 max-w-md text-[0.95rem] leading-[1.75] text-background/72 sm:mt-9 sm:text-lg sm:leading-[1.7]">
            {hero.description}
          </p>

          <div className="mt-11 flex w-full max-w-full flex-col items-start gap-5 sm:mt-12 sm:flex-row sm:items-center sm:gap-8">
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
          </div>
        </div>
      </Container>
    </section>
  );
}
