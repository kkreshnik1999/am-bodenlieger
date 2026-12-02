import Link from "next/link";
import { media, mediaRemote, mediaSrc } from "@/data/media";
import { AmbImage } from "@/components/ui/AmbImage";
import { siteConfig } from "@/data/site";

const heroBg = `linear-gradient(90deg,rgba(5,6,7,.88) 0%,rgba(5,6,7,.66) 48%,rgba(5,6,7,.18) 100%),url('${media.interior.local}'),url('${media.interior.remote}') center/cover no-repeat`;

export default function HomePage() {
  return (
    <>
      <div className="amb-hero" style={{ background: heroBg }}>
        <div className="amb-wrap">
          <div className="amb-eyebrow">
            Bodenleger &amp; Fliesenarbeiten · Düsseldorf &amp; Umgebung
          </div>
          <h1
            style={{
              fontSize: "clamp(34px,5.4vw,58px)",
              lineHeight: 1.03,
              maxWidth: 820,
              margin: "12px 0 20px",
              letterSpacing: "-.025em",
            }}
          >
            Böden &amp; Fliesen, die Räume verändern.
          </h1>
          <p style={{ fontSize: 19, maxWidth: 760, lineHeight: 1.7 }}>
            Bodenleger &amp; Fliesenarbeiten in Düsseldorf und Umgebung – mit
            sauberer Ausführung, klarer Kommunikation und einem Blick für
            Details. Von Parkett und Vinyl bis zu Fliesen in Bad, Küche und
            Außenbereich.
          </p>
          <Link className="amb-btn amb-btn-primary" href="/booking">
            Kostenloses Angebot
          </Link>
          <a
            className="amb-btn"
            style={{ border: "1px solid #73787e", color: "#fff" }}
            href="tel:+4917661877792"
          >
            Jetzt anrufen
          </a>
        </div>
      </div>

      <div className="amb-service-ticker" aria-label="Leistungen">
        <div className="amb-service-track">
          {[
            "Parkett",
            "Vinyl",
            "Fliesen",
            "Bad",
            "Küche",
            "Terrasse",
            "Renovierung",
            "Düsseldorf",
            "Parkett",
            "Vinyl",
            "Fliesen",
            "Bad",
            "Küche",
            "Terrasse",
            "Renovierung",
            "Düsseldorf",
          ].map((label, i) => (
            <span key={`${label}-${i}`}>{label}</span>
          ))}
        </div>
      </div>

      <div className="amb-trust">
        <div>
          <strong>Sauber. Präzise. Zuverlässig.</strong>
          <span>Qualität, die man sieht und spürt.</span>
        </div>
        <div>
          <strong>Persönliche Beratung</strong>
          <span>Wir nehmen uns Zeit für Ihr Anliegen.</span>
        </div>
        <div>
          <strong>Faire Preise</strong>
          <span>Transparent und ehrlich.</span>
        </div>
        <div>
          <strong>Düsseldorf &amp; Umgebung</strong>
          <span>Schnell bei Ihnen vor Ort.</span>
        </div>
      </div>

      <section className="amb-section">
        <div className="amb-wrap">
          <div className="amb-eyebrow">Unsere Leistungen</div>
          <h2>
            Mehr als nur Boden.
            <br />
            Ein ganzheitlicher Service.
          </h2>
          <p style={{ maxWidth: 620, color: "#bfc2c6", fontSize: 17 }}>
            Untergrundvorbereitung, Bodenrenovierung und Sockelleisten aus einer
            Hand.
          </p>
          <div className="amb-grid amb-grid-4">
            <div className="amb-card">
              <div className="amb-service-icon">▱</div>
              <h3>Bodenleger</h3>
              <p>Parkett, Laminat, Vinyl, Designböden u. v. m.</p>
            </div>
            <div className="amb-card">
              <div className="amb-service-icon">⌘</div>
              <h3>Fliesenarbeiten</h3>
              <p>Wand- und Bodenfliesen für Küche, Bad und Wohnräume.</p>
            </div>
            <div className="amb-card">
              <div className="amb-service-icon">▰</div>
              <h3>Renovierung</h3>
              <p>
                Untergrundvorbereitung, Bodenrenovierung und Sockelleisten aus
                einer Hand.
              </p>
            </div>
            <div className="amb-card">
              <div className="amb-service-icon">⌁</div>
              <h3>Sonderlösungen</h3>
              <p>Treppen, Terrassen und individuelle Projekte.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="amb-section amb-dark">
        <div className="amb-wrap">
          <div className="amb-grid amb-grid-2" style={{ alignItems: "center" }}>
            <div>
              <div className="amb-eyebrow">Fliesen &amp; Raumgestaltung</div>
              <h2>
                Bad und Küche
                <br />
                mit einem starken Finish.
              </h2>
              <p>
                Großformatige Fliesen, klare Fugenbilder und eine saubere
                Ausführung machen aus Bad und Küche Räume mit moderner Wirkung.
              </p>
              <Link className="amb-btn amb-btn-light" href="/services">
                Leistungen ansehen
              </Link>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <AmbImage
              className="amb-img"
              loading="lazy"
              decoding="async"
              src={mediaSrc("bathroom")} fallbackSrc={mediaRemote("bathroom")}
              alt={media.bathroom.alt}
            />
          </div>
        </div>
      </section>

      <section className="amb-section">
        <div className="amb-wrap">
          <div className="amb-grid amb-grid-2" style={{ alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <AmbImage
              className="amb-img"
              loading="lazy"
              decoding="async"
              src={mediaSrc("interior")} fallbackSrc={mediaRemote("interior")}
              alt={media.interior.alt}
            />
            <div>
              <div className="amb-eyebrow">Über AM Bodenleger</div>
              <h2>Handwerk mit Anspruch.</h2>
              <p>
                Wir verbinden sorgfältige Vorbereitung, präzise Verlegung und
                ein Auge für Details. Von der ersten Beratung bis zur letzten
                Abschlussleiste bleibt der Ablauf klar und persönlich.
              </p>
              <ul className="amb-list">
                <li>Persönliche Beratung</li>
                <li>Saubere und präzise Ausführung</li>
                <li>Hochwertige Materialien</li>
                <li>Transparente Abstimmung</li>
              </ul>
              <Link className="amb-btn amb-btn-primary" href="/about">
                Mehr über uns
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className="amb-section"
        style={{ background: "#101214", borderTop: "1px solid #24272a" }}
      >
        <div className="amb-wrap">
          <div className="amb-eyebrow">Warum AM Bodenleger</div>
          <h2>Sauber. Präzise. Zuverlässig.</h2>
          <div className="amb-grid amb-grid-3">
            <div className="amb-card">
              <h3>Saubere Vorbereitung</h3>
              <p>
                Ein guter Boden beginnt mit einem passenden, tragfähigen
                Untergrund.
              </p>
            </div>
            <div className="amb-card">
              <h3>Präzise Verlegung</h3>
              <p>
                Gerade Linien, saubere Kanten und sorgfältige Übergänge für ein
                ruhiges Gesamtbild.
              </p>
            </div>
            <div className="amb-card">
              <h3>Persönlich erreichbar</h3>
              <p>Direkte Abstimmung und ein Ansprechpartner für Ihre Anfrage.</p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="amb-section"
        style={{ background: "#151719", color: "#fff" }}
      >
        <div className="amb-wrap">
          <div className="amb-grid amb-grid-2" style={{ alignItems: "center" }}>
            <div>
              <div className="amb-eyebrow">Unser Anspruch</div>
              <h2>Verlässlich. Sauber. Ehrlich.</h2>
              <p>
                Wir arbeiten mit Einsatz und Sorgfalt – von der Vorbereitung des
                Untergrunds bis zur letzten Kante. Eine gute Arbeit bedeutet für
                uns nicht nur ein schönes Ergebnis, sondern auch klare
                Absprachen, saubere Ausführung und einen respektvollen Umgang mit
                Ihrem Zuhause.
              </p>
              <p>
                Wir nehmen uns Zeit für Ihr Projekt, beraten Sie ehrlich und
                suchen eine Lösung, die zu Raum, Material und Budget passt.
              </p>
            </div>
            <div
              className="amb-card"
              style={{
                background: "#232528",
                border: "1px solid rgba(255,255,255,.14)",
                color: "#fff",
              }}
            >
              <h3 style={{ color: "#fff" }}>Was Sie erwarten können</h3>
              <ul className="amb-list" style={{ color: "#fff" }}>
                <li>Persönliche Beratung</li>
                <li>Saubere und strukturierte Arbeit</li>
                <li>Hoher Anspruch an Details</li>
                <li>Klare Kommunikation</li>
                <li>
                  Bereitschaft, Ihr Projekt zuverlässig umzusetzen
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="amb-section">
        <div className="amb-wrap">
          <div className="amb-eyebrow">Projekte &amp; Eindrücke</div>
          <h2>Materialien, Räume, Ergebnisse.</h2>
          <div className="amb-grid amb-grid-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <AmbImage
              className="amb-img"
              loading="lazy"
              decoding="async"
              src={mediaSrc("parkett")} fallbackSrc={mediaRemote("parkett")}
              alt={media.parkett.alt}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <AmbImage
              className="amb-img"
              loading="lazy"
              decoding="async"
              src={mediaSrc("vinyl")} fallbackSrc={mediaRemote("vinyl")}
              alt={media.vinyl.alt}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <AmbImage
              className="amb-img"
              loading="lazy"
              decoding="async"
              src={mediaSrc("bathroom")} fallbackSrc={mediaRemote("bathroom")}
              alt="Modernes Bad mit Fliesen"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <AmbImage
              className="amb-img"
              loading="lazy"
              decoding="async"
              src={mediaSrc("kitchen")} fallbackSrc={mediaRemote("kitchen")}
              alt={media.kitchen.alt}
            />
          </div>
          <p style={{ marginTop: 18 }}>
            <Link className="amb-btn amb-btn-primary" href="/projekte">
              Projekte ansehen
            </Link>
          </p>
        </div>
      </section>

      <section id="vorher-nachher" className="amb-section amb-dark">
        <div className="amb-wrap">
          <div className="amb-grid amb-grid-2">
            <div>
              <div className="amb-eyebrow">Vorher &amp; Nachher</div>
              <h2>
                Ausgangssituation prüfen. Sauber aufbauen. Starkes Ergebnis.
              </h2>
              <p>
                Wir zeigen echte Vorher-Nachher-Projekte, sobald eigene
                Projektfotos vorliegen.
              </p>
            </div>
            <div className="amb-card">
              <h3>Ihre Fotos kommen hierhin.</h3>
              <p>
                Eigene Bilder von Bad, Küche, Böden oder Außenbereichen machen
                die Referenzen authentisch und nachvollziehbar.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="amb-section">
        <div className="amb-wrap">
          <div className="amb-eyebrow">Ablauf</div>
          <h2>So läuft Ihre Anfrage ab.</h2>
          <div className="amb-grid amb-grid-3">
            <div className="amb-card">
              <h3>01 · Anfrage</h3>
              <p>
                Leistung, Raum und Projekt kurz beschreiben oder Fotos senden.
              </p>
            </div>
            <div className="amb-card">
              <h3>02 · Abstimmung</h3>
              <p>Wir klären Umfang, Wünsche und die nächsten Schritte.</p>
            </div>
            <div className="amb-card">
              <h3>03 · Ausführung</h3>
              <p>
                Nach Vereinbarung wird sauber, strukturiert und termingerecht
                gearbeitet.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="amb-section">
        <div className="amb-wrap">
          <div className="amb-contact">
            <div className="amb-eyebrow">Kontakt</div>
            <h2>Aus vier Wänden wird Ihr Raum.</h2>
            <p>
              Zeigen Sie uns, was Sie vorhaben – Boden, Fliesen oder Renovierung.
              Wir sprechen über die passende Lösung und die nächsten Schritte.
            </p>
            <p style={{ fontSize: 16, color: "#bfc2c6" }}>
              Boden, Fliesen oder Renovierung – wir besprechen Ihr Vorhaben
              persönlich.
            </p>
            <p>
              <strong>{siteConfig.name}</strong>
              <br />
              Lilli-Marx-Straße 10
              <br />
              40597 Düsseldorf
              <br />
              Tel. <a href="tel:+4917661877792">0176 61877792</a>
              <br />
              E-Mail:{" "}
              <a href={`mailto:${siteConfig.contact.email}`}>
                {siteConfig.contact.email}
              </a>
            </p>
            <Link className="amb-btn amb-btn-primary" href="/booking">
              Kostenloses Angebot
            </Link>
            <a
              className="amb-btn"
              style={{ border: "1px solid #73787e", color: "#fff" }}
              href="tel:+4917661877792"
            >
              Jetzt anrufen
            </a>
          </div>
        </div>
      </section>
    </>
  );
}