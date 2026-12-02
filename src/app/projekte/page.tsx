import Link from "next/link";
import { media, mediaRemote, mediaSrc } from "@/data/media";
import { AmbImage } from "@/components/ui/AmbImage";

export default function ProjektePage() {
  return (
    <>
      <section style={{ background: "#171717", color: "#fff", padding: "78px 24px" }}>
        <div style={{ maxWidth: 1120, margin: "auto" }}>
          <p
            style={{
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: ".16em",
              textTransform: "uppercase",
              color: "#aaa",
            }}
          >
            Projekte
          </p>
          <h1
            style={{
              fontSize: "clamp(42px,6vw,68px)",
              lineHeight: 1.02,
              margin: "12px 0 20px",
            }}
          >
            Unsere Arbeiten. Unser Anspruch.
          </h1>
          <p style={{ fontSize: 19, lineHeight: 1.7, maxWidth: 760, color: "#d0d0d0" }}>
            Hier zeigen wir verschiedene Boden- und Fliesenlösungen. Die aktuellen
            Bilder dienen teilweise als Inspiration – echte Projektfotos ersetzen
            wir später durch Ihre eigenen Arbeiten.
          </p>
        </div>
      </section>

      <section style={{ background: "#ececec", padding: "70px 24px" }}>
        <div style={{ maxWidth: 1120, margin: "auto" }}>
          <div style={{ display: "grid", gap: 70 }}>
            <article
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
                gap: 34,
                alignItems: "center",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <AmbImage
                src={mediaSrc("parkett")} fallbackSrc={mediaRemote("parkett")}
                alt="Parkettboden in modernem Wohnraum"
                style={{ width: "100%", height: 420, objectFit: "cover" }}
              />
              <div>
                <p
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: ".14em",
                    color: "#666",
                  }}
                >
                  01 / BODEN
                </p>
                <h2 style={{ fontSize: 38, color: "#181818", margin: "8px 0 14px" }}>
                  Parkett &amp; Holzoptik
                </h2>
                <p style={{ fontSize: 18, lineHeight: 1.7, color: "#4d4d4d" }}>
                  Warme Bodenflächen geben einem Raum Charakter. Wichtig sind dabei
                  ein sauber vorbereiteter Untergrund, präzise Verlegung und ein
                  ordentliches Finish.
                </p>
              </div>
            </article>

            <article
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
                gap: 34,
                alignItems: "center",
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: ".14em",
                    color: "#666",
                  }}
                >
                  02 / DESIGNBODEN
                </p>
                <h2 style={{ fontSize: 38, color: "#181818", margin: "8px 0 14px" }}>
                  Vinyl &amp; moderne Böden
                </h2>
                <p style={{ fontSize: 18, lineHeight: 1.7, color: "#4d4d4d" }}>
                  Moderne Designböden verbinden eine klare Optik mit praktischer
                  Nutzung. Wir achten auf saubere Übergänge, Kanten und ein stimmiges
                  Gesamtbild.
                </p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <AmbImage
                src={mediaSrc("vinyl")} fallbackSrc={mediaRemote("vinyl")}
                alt="Moderner Vinylboden in einem Wohnraum"
                style={{ width: "100%", height: 420, objectFit: "cover" }}
              />
            </article>

            <article
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
                gap: 34,
                alignItems: "center",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <AmbImage
                src={mediaSrc("bathroom")} fallbackSrc={mediaRemote("bathroom")}
                alt="Modernes Badezimmer mit Fliesen"
                style={{ width: "100%", height: 420, objectFit: "cover" }}
              />
              <div>
                <p
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: ".14em",
                    color: "#666",
                  }}
                >
                  03 / FLIESEN
                </p>
                <h2 style={{ fontSize: 38, color: "#181818", margin: "8px 0 14px" }}>
                  Bad, Küche &amp; Flächen
                </h2>
                <p style={{ fontSize: 18, lineHeight: 1.7, color: "#4d4d4d" }}>
                  Fliesen verändern einen Raum sichtbar. Gerade Linien, passende
                  Fugen und saubere Anschlüsse machen den Unterschied zwischen
                  schnell gemacht und sorgfältig ausgeführt.
                </p>
              </div>
            </article>

            <article
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
                gap: 34,
                alignItems: "center",
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: ".14em",
                    color: "#666",
                  }}
                >
                  04 / INTERIEUR
                </p>
                <h2 style={{ fontSize: 38, color: "#181818", margin: "8px 0 14px" }}>
                  Boden als Teil des Raums
                </h2>
                <p style={{ fontSize: 18, lineHeight: 1.7, color: "#4d4d4d" }}>
                  Ein guter Boden soll nicht allein gut aussehen. Er muss zum Raum,
                  zur Nutzung und zum gesamten Interieur passen.
                </p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <AmbImage
                src={mediaSrc("interior")} fallbackSrc={mediaRemote("interior")}
                alt="Modernes Interieur mit hochwertigem Boden"
                style={{ width: "100%", height: 420, objectFit: "cover" }}
              />
            </article>
          </div>
        </div>
      </section>

      <section
        style={{
          background: "#202020",
          color: "#fff",
          padding: "68px 24px",
          textAlign: "center",
        }}
      >
        <section
          className="amb-real-project"
          style={{
            background: "#eef0f1",
            color: "#17191b",
            padding: "78px 22px",
            borderTop: "1px solid #d9dcde",
            borderBottom: "1px solid #d9dcde",
          }}
        >
          <div className="amb-rp-wrap">
            <div className="amb-rp-head">
              <p className="amb-rp-kicker">Reales Projekt</p>
              <h2>Vom Rückbau bis zur neuen Fläche.</h2>
              <p className="amb-rp-lead">
                Ein Einblick in eine Badsanierung: Vorbereitung, Fliesenarbeiten und
                der fertige Stand. So wird aus einer alten Fläche Schritt für Schritt
                ein stimmiges Gesamtbild.
              </p>
            </div>
            <div className="amb-rp-grid">
              <div className="amb-rp-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <AmbImage
                  src={mediaSrc("badVorher")} fallbackSrc={mediaRemote("badVorher")}
                  alt={media.badVorher.alt}
                />
                <span className="amb-rp-tag">Projektfoto</span>
              </div>
              <div className="amb-rp-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <AmbImage
                  src={mediaSrc("badNachher")} fallbackSrc={mediaRemote("badNachher")}
                  alt={media.badNachher.alt}
                />
                <span className="amb-rp-tag">Projektfoto</span>
              </div>
            </div>
            <div className="amb-extra-projects">
              <h3>Weitere Einblicke</h3>
              <div className="amb-extra-grid">
                <a href={mediaSrc("projektD10")}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <AmbImage src={mediaSrc("projektD10")} fallbackSrc={mediaRemote("projektD10")} alt={media.projektD10.alt} />
                </a>
                <a href={mediaSrc("projektD11")}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <AmbImage src={mediaSrc("projektD11")} fallbackSrc={mediaRemote("projektD11")} alt={media.projektD11.alt} />
                </a>
                <a href={mediaSrc("projektD12")}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <AmbImage src={mediaSrc("projektD12")} fallbackSrc={mediaRemote("projektD12")} alt={media.projektD12.alt} />
                </a>
              </div>
            </div>
            <p className="amb-rp-note">
              Echte Aufnahmen eines Projekts von AM Bodenleger.
            </p>
          </div>
        </section>

        <div style={{ maxWidth: 800, margin: "auto" }}>
          <p style={{ fontSize: 12, letterSpacing: ".15em", color: "#aaa" }}>
            IHR PROJEKT
          </p>
          <h2 style={{ fontSize: 40, margin: "8px 0 14px" }}>
            Zeigen Sie uns, was Sie vorhaben.
          </h2>
          <p style={{ color: "#ccc", fontSize: 18, lineHeight: 1.6 }}>
            Ob neuer Boden, Fliesen oder Renovierung – wir schauen uns Ihr Vorhaben
            gerne an.
          </p>
          <Link
            href="/contact/"
            style={{
              display: "inline-block",
              marginTop: 18,
              background: "#fff",
              color: "#171717",
              padding: "16px 25px",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            Kostenloses Angebot anfragen
          </Link>
        </div>
      </section>
    </>
  );
}