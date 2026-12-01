"use client";

import { useState } from "react";

type AmbImageProps = {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  width?: number;
  height?: number;
  loading?: "lazy" | "eager";
  decoding?: "async" | "auto" | "sync";
};

/**
 * Renders original remote/local images with a dark placeholder if the asset 404s
 * (WP uploads are currently missing on the live host).
 */
export function AmbImage({
  src,
  alt,
  className,
  style,
  width,
  height,
  loading = "lazy",
  decoding = "async",
}: AmbImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={className}
        role="img"
        aria-label={alt}
        style={{
          ...style,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(145deg,#2a2d30,#17191c)",
          color: "#8e9499",
          fontSize: 13,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          textAlign: "center",
          padding: 16,
          boxSizing: "border-box",
        }}
      >
        {alt || "Bild folgt"}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
      onError={() => setFailed(true)}
    />
  );
}
