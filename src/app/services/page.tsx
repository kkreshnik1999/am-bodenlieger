import Link from "next/link";

const services = [
  {
    title: "Laminat",
    text: "Vielseitig, robust und sauber verlegt – passend zu Raum und Nutzung.",
  },
  {
    title: "Parkett",
    text: "Parkett bringt Wärme und Charakter in den Raum. Entscheidend sind ein geeigneter Untergrund, passende Verlegerichtung und sorgfältig ausgeführte Anschlüsse für ein harmonisches Gesamtbild.",
  },
  {
    title: "Vinyl & Designboden",
    text: "Vinyl und Designböden bieten viele Möglichkeiten bei Optik und Nutzung. Je nach Raum wählen wir eine passende Lösung und achten besonders auf Untergrund, Anschlüsse und langlebige Übergänge.",
  },
  {
    title: "Fliesen",
    text: "Fliesen verbinden Belastbarkeit mit vielseitiger Gestaltung. Für Wand und Boden berücksichtigen wir Format, Verlegebild, Übergänge und Fugen, damit die Fläche ruhig und hochwertig wirkt.",
  },
  {
    title: "Bad & Küche",
    text: "Moderne Fliesenlösungen für Badezimmer, Duschen, Küchen und Böden.",
  },
  {
    title: "Terrasse & Außenbereich",
    text: "Fliesen für Terrasse, Balkon und andere Außenflächen.",
  },
  {
    title: "Teppich & PVC",
    text: "Funktionale Beläge für Räume mit individuellen Anforderungen.",
  },
  {
    title: "Bodenrenovierung & Sanierung",
    text: "Bestehende Flächen vorbereiten, erneuern und hochwertig aufwerten.",
  },
  {
    title: "Untergrundvorbereitung",
    text: "Ein guter Boden beginnt unter der sichtbaren Oberfläche. Wir bereiten den Untergrund passend zum vorgesehenen Belag vor, damit Aufbau, Ebenheit und spätere Nutzung zusammenpassen.",
  },
  {
    title: "Sockelleisten",
    text: "Saubere Abschlüsse, Übergänge und Details für ein rundes Ergebnis.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="amb-services-hero">
        <div className="amb-services-hero-inner">
          <div className="amb-services-kicker">Leistungen · AM Bodenleger</div>
          <h1>Boden- und Fliesenarbeiten mit Anspruch.</h1>
          <p className="amb-services-lead">
            Von der sorgfältigen Untergrundvorbereitung bis zum fertigen Boden:
            Wir realisieren passende Lösungen für Wohnräume, Küchen, Bäder,
            Terrassen und weitere Flächen. Dabei achten wir auf Material, Nutzung,
            Übergänge und ein stimmiges Gesamtbild.
          </p>
          <div className="amb-services-mini">
            <span>Bodenarbeiten</span>
            <span>Fliesen</span>
            <span>Renovierung</span>
            <span>Außenbereiche</span>
          </div>
        </div>
      </section>

      <section style={{ padding: "72px 24px", background: "#17191b" }}>
        <div
          className="amb-services-grid"
          style={{
            maxWidth: 1180,
            margin: "auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
            gap: 18,
          }}
        >
          {services.map((item) => (
            <article key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="amb-services-cta">
        <div className="amb-services-cta-in">
          <div>
            <small>Ihr Projekt · Unser Handwerk</small>
            <h2>Bereit für den nächsten Schritt?</h2>
            <p>
              Erzählen Sie uns kurz, was Sie vorhaben. Wir besprechen Boden,
              Fliesen oder Renovierung persönlich und finden die passende Lösung
              für Ihr Projekt.
            </p>
          </div>
          <Link href="/contact/">Projekt anfragen</Link>
        </div>
      </section>
    </>
  );
}