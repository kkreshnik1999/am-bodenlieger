import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <section
        className="amb-section"
        style={{
          background:
            "radial-gradient(circle at 82% 18%,rgba(255,255,255,.10),transparent 28%),radial-gradient(circle at 12% 82%,rgba(255,255,255,.06),transparent 24%),linear-gradient(135deg,#303337 0%,#24272a 52%,#1e2023 100%)",
          color: "#fff",
          position: "relative",
          overflow: "hidden",
          borderBottom: "1px solid rgba(255,255,255,.08)",
        }}
      >
        <div className="amb-wrap">
          <div className="amb-eyebrow">Über AM Bodenleger</div>
          <h1
            style={{
              fontSize: "clamp(34px,5vw,52px)",
              lineHeight: 1.05,
              letterSpacing: "-.02em",
            }}
          >
            Handwerk mit Anspruch.
          </h1>
          <p
            style={{
              fontSize: 18,
              maxWidth: 760,
              lineHeight: 1.75,
              color: "#e1e3e5",
            }}
          >
            AM Bodenleger ist Ihr Ansprechpartner für Boden- und Fliesenarbeiten
            in Düsseldorf und Umgebung. Wir setzen Projekte mit Einsatz, Sorgfalt
            und einem klaren Blick fürs Detail um – von der ersten Anfrage bis zum
            sauberen Abschluss.
          </p>
          <p
            style={{
              fontSize: 16,
              maxWidth: 760,
              lineHeight: 1.75,
              color: "#bfc2c5",
            }}
          >
            Ob neuer Boden, Fliesenarbeiten oder Renovierung: Wir nehmen uns Zeit
            für Ihr Vorhaben, sprechen die nächsten Schritte verständlich mit
            Ihnen ab und bleiben für Anfragen rund um die Uhr erreichbar.
          </p>
        </div>
      </section>

      <section className="amb-section">
        <div className="amb-wrap">
          <div className="amb-grid amb-grid-2" style={{ alignItems: "center" }}>
            <div>
              <div className="amb-eyebrow">Über AM Bodenleger</div>
              <h2 style={{ fontSize: "clamp(30px,4vw,44px)", lineHeight: 1.12 }}>
                Persönlich, zuverlässig und bereit für Ihr Projekt.
              </h2>
              <p>
                Wir sind ein Bodenleger- und Fliesenbetrieb mit Fokus auf saubere
                Ausführung, klare Absprachen und Lösungen, die zum jeweiligen Raum
                passen. Dabei geht es für uns nicht nur darum, einen Boden zu
                verlegen oder Fliesen zu setzen – wir möchten, dass am Ende das
                gesamte Ergebnis stimmig ist.
              </p>
              <p>
                Von der Vorbereitung des Untergrunds über die Auswahl und
                Verarbeitung des Materials bis zu Kanten, Übergängen und
                Sockelleisten achten wir auf die Details, die einen Raum am Ende
                hochwertig wirken lassen.
              </p>
              <p>
                Sie können uns Ihr Vorhaben schildern, Fragen stellen oder direkt
                eine Anfrage senden. Für erste Anfragen und Terminabsprachen sind
                wir <strong>24/7 erreichbar</strong>, damit Sie sich melden können,
                wenn es für Sie passt.
              </p>
            </div>
            <div className="amb-card">
              <h3>Wofür wir stehen</h3>
              <ul className="amb-list">
                <li>Qualität statt Schnellschüsse</li>
                <li>Saubere und strukturierte Arbeitsweise</li>
                <li>Ehrliche Beratung ohne unnötige Versprechen</li>
                <li>Klare Kommunikation während des Projekts</li>
                <li>Respektvoller Umgang mit Ihrem Zuhause</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="amb-section amb-about-trust">
        <div className="amb-wrap">
          <div className="amb-trust-grid">
            <div>
              <div className="amb-eyebrow" style={{ color: "#666d72" }}>
                Warum AM Bodenleger
              </div>
              <h2>Sie sollen von Anfang an wissen, woran Sie sind.</h2>
              <p className="amb-trust-lead">
                Ein gutes Ergebnis beginnt für uns nicht erst mit der Verlegung.
                Wir hören zu, klären die wichtigsten Punkte und besprechen den
                Ablauf so, dass Sie wissen, was als Nächstes passiert. Gerade bei
                Boden- und Fliesenarbeiten zählt neben dem Handwerk auch das
                Vertrauen.
              </p>
              <div className="amb-trust-steps">
                <div className="amb-trust-step">
                  <b>01 · Zuhören</b>
                  <span>
                    Was möchten Sie verändern? Wir schauen auf Raum, Nutzung und
                    Ihre Wünsche.
                  </span>
                </div>
                <div className="amb-trust-step">
                  <b>02 · Klar planen</b>
                  <span>
                    Die nächsten Schritte werden verständlich besprochen – ohne
                    unnötiges Drumherum.
                  </span>
                </div>
                <div className="amb-trust-step">
                  <b>03 · Sauber umsetzen</b>
                  <span>
                    Untergrund, Übergänge, Kanten und Details gehören für uns zum
                    Gesamtbild.
                  </span>
                </div>
                <div className="amb-trust-step">
                  <b>04 · Erreichbar bleiben</b>
                  <span>
                    Fragen, Abstimmungen oder eine neue Anfrage: Sie können uns
                    jederzeit kontaktieren.
                  </span>
                </div>
              </div>
            </div>
            <div className="amb-trust-note">
              <div className="small">AM Bodenleger · Düsseldorf</div>
              <h3>Kein komplizierter Weg. Ein direkter Ansprechpartner.</h3>
              <p>
                Sie müssen nicht erst herausfinden, wen Sie bei Fragen ansprechen.
                Schreiben Sie uns, rufen Sie an oder schildern Sie kurz Ihr
                Vorhaben. Gemeinsam klären wir, was sinnvoll ist und wie es
                weitergeht.
              </p>
              <div className="amb-trust-contact">
                <div>
                  <strong>Persönlich anfragen</strong>
                  <span>Für Boden, Fliesen &amp; Renovierung</span>
                </div>
                <a className="amb-trust-phone" href="tel:+4917661877792">
                  Jetzt anrufen →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="amb-section amb-promise"
        style={{
          background: "linear-gradient(145deg,#26292c,#1d2023)",
          color: "#fff",
          borderTop: "1px solid rgba(255,255,255,.06)",
          borderBottom: "1px solid rgba(255,255,255,.06)",
        }}
      >
        <div className="amb-wrap">
          <div className="amb-promise-grid">
            <div>
              <div className="amb-kicker-line">
                <span />
                AM Bodenleger · Düsseldorf
              </div>
              <div className="amb-eyebrow">Unser Anspruch</div>
              <h2>
                Saubere Arbeit. Klare Absprachen. Ein Ergebnis, das zum Raum passt.
              </h2>
              <p className="amb-lead">
                Ein neuer Boden oder neue Fliesen verändern einen Raum deutlich.
                Deshalb planen wir nicht einfach nur die Verlegung, sondern achten
                auf Vorbereitung, Material, Kanten, Übergänge und den sauberen
                Abschluss. Unser Anspruch: verlässlich arbeiten, verständlich
                kommunizieren und Ihr Projekt ordentlich zu Ende bringen.
              </p>
              <div className="amb-firm-points">
                <div className="amb-firm-point">
                  <b>Direkt &amp; persönlich</b>
                  <span>Klare Ansprechpartner und kurze Wege.</span>
                </div>
                <div className="amb-firm-point">
                  <b>Von Anfang bis Abschluss</b>
                  <span>Vom Untergrund bis zum letzten Detail.</span>
                </div>
                <div className="amb-firm-point">
                  <b>Düsseldorf &amp; Umgebung</b>
                  <span>Boden- und Fliesenarbeiten für private Projekte.</span>
                </div>
              </div>
              <div className="amb-actions">
                <Link className="amb-btn amb-btn-primary" href="/booking">
                  Projekt anfragen
                </Link>
                <Link className="amb-btn amb-btn-secondary" href="/contact">
                  Kontakt aufnehmen
                </Link>
              </div>
            </div>
            <div className="amb-company-card">
              <div className="small">AM Bodenleger</div>
              <strong>Boden &amp; Fliesen</strong>
              <p>
                Moderne Lösungen für Wohnräume, Küchen, Bäder, Terrassen und
                weitere Flächen – mit Fokus auf saubere Ausführung und ein
                stimmiges Gesamtbild.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}