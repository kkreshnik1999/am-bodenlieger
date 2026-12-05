/**
 * Media assets. Local files are served from `/_next/static/media/` because
 * the production process may not serve `/public` reliably when owned by a
 * foreign PM2 daemon; `_next/static` is always readable from the active build.
 */
export const media = {
  logo: {
    remote: "/images/logo.svg",
    local: "/_next/static/media/logo.png",
    alt: "AM Bodenleger Logo",
  },
  interior: {
    remote:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2400&q=80",
    local: "/_next/static/media/interior.jpg",
    alt: "Modernes Interieur mit hochwertigem Boden",
  },
  parkett: {
    remote:
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1800&q=80",
    local: "/_next/static/media/parkett.jpg",
    alt: "Parkettboden",
  },
  vinyl: {
    remote:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1800&q=80",
    local: "/_next/static/media/vinyl.jpg",
    alt: "Vinylboden",
  },
  bathroom: {
    remote:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80",
    local: "/_next/static/media/Modernes-Badezimmer-mit-Fliesen.jpg",
    alt: "Modernes Badezimmer mit großformatigen Fliesen",
  },
  kitchen: {
    remote:
      "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1600&q=80",
    local: "/_next/static/media/Moderne-Kuche-mit-Fliesen-Backsplash-scaled.jpg",
    alt: "Moderne Küche mit Fliesen-Backsplash",
  },
  badVorher: {
    remote:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=80",
    local: "/_next/static/media/Badsanierung-Dusseldorf-vorher.jpg",
    alt: "Weiße Wandfliesen und dunkler Boden im Bad",
  },
  badNachher: {
    remote:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1600&q=80",
    local: "/_next/static/media/Badsanierung-Dusseldorf-nachher.jpg",
    alt: "Badrenovierung mit dunklem Boden und weißen Wandfliesen",
  },
  projektD10: {
    remote:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
    local: "/_next/static/media/AM-Bodenleger-Projekt-d10.jpg",
    alt: "Projektarbeit von AM Bodenleger",
  },
  projektD11: {
    remote:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    local: "/_next/static/media/AM-Bodenleger-Projekt-d11.jpg",
    alt: "Projektarbeit von AM Bodenleger",
  },
  projektD12: {
    remote:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=80",
    local: "/_next/static/media/AM-Bodenleger-Projekt-d12.jpg",
    alt: "Projektarbeit von AM Bodenleger",
  },
} as const;

export function mediaSrc(key: keyof typeof media): string {
  return media[key].local;
}

export function mediaRemote(key: keyof typeof media): string {
  return media[key].remote;
}
