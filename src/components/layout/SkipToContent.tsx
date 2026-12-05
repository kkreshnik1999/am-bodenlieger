export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="absolute left-4 top-4 z-[120] -translate-y-[150%] rounded-sm bg-dark px-4 py-3 text-sm text-background opacity-0 transition-[transform,opacity] focus:translate-y-0 focus:opacity-100 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-wood"
    >
      Zum Inhalt springen
    </a>
  );
}
