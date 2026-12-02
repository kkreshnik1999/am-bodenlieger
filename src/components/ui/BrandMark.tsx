import { AmbImage } from "@/components/ui/AmbImage";
import { media, mediaRemote, mediaSrc } from "@/data/media";

type BrandMarkProps = {
  size?: number;
};

/** Original logo — local PNG first, then remote WP URL, then dark AM mark via AmbImage. */
export function BrandMark({ size = 86 }: BrandMarkProps) {
  return (
    <span className="amb-logo-mark">
      <AmbImage
        src={mediaSrc("logo")}
        fallbackSrc={mediaRemote("logo")}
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
