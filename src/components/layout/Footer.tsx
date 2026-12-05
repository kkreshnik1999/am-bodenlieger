import Link from "next/link";
import { services } from "@/data/services";
import { siteConfig, siteSocial } from "@/data/site";
import {
  getConfiguredAddress,
  getConfiguredEmail,
  getConfiguredHours,
  getConfiguredPhone,
  hasAnyConfiguredContact,
  toTelHref,
} from "@/lib/contact";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { CopyrightYear } from "./CopyrightYear";

export function Footer() {
  const address = getConfiguredAddress();
  const phone = getConfiguredPhone();
  const email = getConfiguredEmail();
  const hours = getConfiguredHours();
  const hasContact = hasAnyConfiguredContact();

  return (
    <footer className="border-t border-white/8 bg-dark text-background">
      <Container className="py-16 md:py-24 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-8 max-w-sm text-sm leading-[1.85] text-background/48">
              {siteConfig.description}
            </p>
          </div>

          <div className="grid gap-12 sm:grid-cols-3 lg:col-span-8 lg:gap-10">
            <div>
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-beige">
                Navigation
              </p>
              <ul className="mt-6 space-y-3.5">
                {siteConfig.footerNavigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-background/60 transition-colors hover:text-background"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-beige">
                Leistungen
              </p>
              <ul className="mt-6 space-y-3.5">
                {services.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={service.href}
                      className="text-sm text-background/60 transition-colors hover:text-background"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-beige">
                Kontakt
              </p>
              {hasContact ? (
                <ul className="mt-6 space-y-3.5 text-sm text-background/60">
                  {address ? <li className="leading-relaxed">{address}</li> : null}
                  {phone ? (
                    <li>
                      <a
                        href={toTelHref(phone)}
                        className="transition-colors hover:text-background"
                      >
                        {phone}
                      </a>
                    </li>
                  ) : null}
                  {email ? (
                    <li>
                      <a
                        href={`mailto:${email}`}
                        className="transition-colors hover:text-background"
                      >
                        {email}
                      </a>
                    </li>
                  ) : null}
                  {hours ? (
                    <li className="pt-1 text-background/40">{hours}</li>
                  ) : null}
                </ul>
              ) : (
                <ul className="mt-6 space-y-3.5 text-sm text-background/55">
                  <li>
                    <Link
                      href="/kontakt"
                      className="transition-colors hover:text-background"
                    >
                      Anfrageformular
                    </Link>
                  </li>
                  <li className="text-background/35">
                    Kontaktdaten folgen in Kürze
                  </li>
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/8 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs tracking-[0.02em] text-background/40">
            © <CopyrightYear /> {siteConfig.legalName}. Alle Rechte vorbehalten.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {siteConfig.legalLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-xs tracking-[0.02em] text-background/40 transition-colors hover:text-background"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {siteSocial.tiktok ? (
              <li>
                <a
                  href={siteSocial.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs tracking-[0.02em] text-background/40 transition-colors hover:text-background"
                >
                  TikTok
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
