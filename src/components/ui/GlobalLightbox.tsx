"use client";

import { useEffect, useRef, useState } from "react";

export function GlobalLightbox() {
  const [open, setOpen] = useState(false);
  const [src, setSrc] = useState("");
  const [alt, setAlt] = useState("");
  const imgRef = useRef<HTMLImageElement>(null);
  const openRef = useRef(false);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    function closeLb() {
      setOpen(false);
      setSrc("");
      document.body.style.overflow = "";
    }

    function onImgClick(e: MouseEvent) {
      const target = e.target;
      if (!(target instanceof HTMLImageElement)) return;
      if (!target.closest("main")) return;
      if (target.classList.contains("emoji") || target.classList.contains("wp-smiley")) {
        return;
      }
      e.preventDefault();
      e.stopImmediatePropagation();
      const bigSrc = target.currentSrc || target.src;
      if (!bigSrc) return;
      setSrc(bigSrc);
      setAlt(target.alt || "");
      setOpen(true);
      document.body.style.overflow = "hidden";
    }

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && openRef.current) closeLb();
    }

    document.addEventListener("click", onImgClick, true);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onImgClick, true);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
    }
  }, [open]);

  function closeLb() {
    setOpen(false);
    setSrc("");
    document.body.style.overflow = "";
  }

  return (
    <div
      id="ambGlobalLightbox"
      className={open ? "is-open" : ""}
      role="dialog"
      aria-modal="true"
      aria-label="Bild vergrößert"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeLb();
      }}
    >
      <button type="button" aria-label="Schließen" onClick={closeLb}>
        ×
      </button>
      {open && src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={imgRef} src={src} alt={alt} />
      ) : null}
    </div>
  );
}