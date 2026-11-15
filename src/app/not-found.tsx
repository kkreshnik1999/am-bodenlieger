import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center pt-32 pb-24 md:pt-40 md:pb-32">
      <Container narrow className="text-center">
        <p className="eyebrow mb-5">404</p>
        <h1 className="font-display text-[2.35rem] text-dark sm:text-5xl">
          Seite nicht gefunden
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-[1.7] text-text-muted">
          Die angeforderte Seite existiert nicht oder wurde verschoben.
        </p>
        <div className="mt-10 flex justify-center">
          <Button href="/" withArrow>
            Zur Startseite
          </Button>
        </div>
      </Container>
    </section>
  );
}
