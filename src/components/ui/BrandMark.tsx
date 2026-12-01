import { media, mediaSrc } from "@/data/media";

type BrandMarkProps = {
  size?: number;
};

/** Original logo mark (local SVG while WP PNG is unavailable). */
export function BrandMark({ size = 86 }: BrandMarkProps) {
  return (
    <span className="amb-logo-mark">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={mediaSrc("logo")}
        alt={media.logo.alt}
        width={size}
        height={size}
        style={{
          width: size,
          height: size,
          objectFit: "cover",
          objectPosition: "center",
          display: "block",
          border: 0,
        }}
      />
    </span>
  );
}
