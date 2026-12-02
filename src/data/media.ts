/** Original AM Bodenleger media — prefer local /public/images copies. */
export const media = {
  logo: {
    remote:
      "https://am-bodenleger.com/wp-content/uploads/2026/09/AM-Bodenleger-Logo.png",
    local: "/images/logo.png",
    alt: "AM Bodenleger Logo",
  },
  interior: {
    remote:
      "https://am-bodenleger.com/wp-content/uploads/2026/09/AM-Bodenleger-%E2%80%93-Interior.jpg",
    local: "/images/interior.jpg",
    alt: "Modernes Interieur mit hochwertigem Boden",
  },
  parkett: {
    remote:
      "https://am-bodenleger.com/wp-content/uploads/2026/09/AM-Bodenleger-%E2%80%93-Parkett.jpg",
    local: "/images/parkett.jpg",
    alt: "Parkettboden",
  },
  vinyl: {
    remote:
      "https://am-bodenleger.com/wp-content/uploads/2026/09/AM-Bodenleger-%E2%80%93-Vinyl.jpg",
    local: "/images/vinyl.jpg",
    alt: "Vinylboden",
  },
  bathroom: {
    remote:
      "https://am-bodenleger.com/wp-content/uploads/2026/09/Modernes-Badezimmer-mit-Fliesen.jpg",
    local: "/images/Modernes-Badezimmer-mit-Fliesen.jpg",
    alt: "Modernes Badezimmer mit großformatigen Fliesen",
  },
  kitchen: {
    remote:
      "https://am-bodenleger.com/wp-content/uploads/2026/09/Moderne-Kuche-mit-Fliesen-Backsplash-scaled.jpg",
    local: "/images/Moderne-Kuche-mit-Fliesen-Backsplash-scaled.jpg",
    alt: "Moderne Küche mit Fliesen-Backsplash",
  },
  badVorher: {
    remote:
      "https://am-bodenleger.com/wp-content/uploads/2026/09/Badsanierung-Dusseldorf-–-Vorher-2-1.jpg",
    local: "/images/Badsanierung-Dusseldorf-vorher.jpg",
    alt: "Weiße Wandfliesen und dunkler Boden im Bad",
  },
  badNachher: {
    remote:
      "https://am-bodenleger.com/wp-content/uploads/2026/09/Badsanierung-Dusseldorf-–-Nachher-2.jpg",
    local: "/images/Badsanierung-Dusseldorf-nachher.jpg",
    alt: "Badrenovierung mit dunklem Boden und weißen Wandfliesen",
  },
  projektD10: {
    remote:
      "https://am-bodenleger.com/wp-content/uploads/2026/09/AM-Bodenleger-Projekt-d10.jpg",
    local: "/images/AM-Bodenleger-Projekt-d10.jpg",
    alt: "Projektarbeit von AM Bodenleger",
  },
  projektD11: {
    remote:
      "https://am-bodenleger.com/wp-content/uploads/2026/09/AM-Bodenleger-Projekt-d11.jpg",
    local: "/images/AM-Bodenleger-Projekt-d11.jpg",
    alt: "Projektarbeit von AM Bodenleger",
  },
  projektD12: {
    remote:
      "https://am-bodenleger.com/wp-content/uploads/2026/09/AM-Bodenleger-Projekt-d12.jpg",
    local: "/images/AM-Bodenleger-Projekt-d12.jpg",
    alt: "Projektarbeit von AM Bodenleger",
  },
} as const;

/** Prefer local public assets; fall back to original remote WP URLs. */
export function mediaSrc(key: keyof typeof media): string {
  return media[key].local;
}

export function mediaRemote(key: keyof typeof media): string {
  return media[key].remote;
}
