export default function ServiceAreaPage() {
  return (
    <>
      <section style={{ background: "#f3efe8", padding: "72px 24px" }}>
        <div style={{ maxWidth: 1180, margin: "auto" }}>
          <p
            style={{
              color: "#8b6f47",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: ".14em",
              textTransform: "uppercase",
            }}
          >
            Servicegebiet
          </p>
          <h1
            style={{
              fontSize: "clamp(42px,6vw,68px)",
              lineHeight: 1.05,
              color: "#1f1f1c",
            }}
          >
            Bodenleger &amp; Fliesenarbeiten in Düsseldorf und Umgebung.
          </h1>
          <p
            style={{
              fontSize: 20,
              lineHeight: 1.7,
              maxWidth: 800,
              color: "#57554f",
            }}
          >
            Für konkrete Projekte prüfen wir Einsatzort und Verfügbarkeit
            individuell. Sprechen Sie uns direkt an.
          </p>
        </div>
      </section>

      <section style={{ padding: "72px 24px" }}>
        <div
          style={{
            maxWidth: 1180,
            margin: "auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
            gap: 18,
          }}
        >
          <div
            style={{
              padding: 28,
              border: "1px solid #e0dbd1",
              background: "#f7f4ef",
            }}
          >
            <h2>Düsseldorf</h2>
            <p>
              Bodenverlegung, Fliesenarbeiten und Renovierung im Raum Düsseldorf.
            </p>
          </div>
          <div
            style={{
              padding: 28,
              border: "1px solid #e0dbd1",
              background: "#f7f4ef",
            }}
          >
            <h2>Umgebung</h2>
            <p>Auch außerhalb von Düsseldorf prüfen wir Ihr Projekt individuell.</p>
          </div>
          <div
            style={{
              padding: 28,
              border: "1px solid #e0dbd1",
              background: "#f7f4ef",
            }}
          >
            <h2>Ihr Projekt</h2>
            <p>Fragen Sie Ihren gewünschten Einsatzort direkt bei uns an.</p>
          </div>
        </div>
      </section>
    </>
  );
}