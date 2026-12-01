"use client";

export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="amb-skip-link"
      style={{
        position: "absolute",
        left: 16,
        top: 16,
        zIndex: 120,
        padding: "12px 16px",
        background: "#fff",
        color: "#111315",
        fontWeight: 700,
        textDecoration: "none",
        transform: "translateY(-150%)",
      }}
      onFocus={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
      }}
      onBlur={(e) => {
        e.currentTarget.style.transform = "translateY(-150%)";
      }}
    >
      Zum Inhalt springen
    </a>
  );
}