import Image from "next/image";
import { images, type ImageKey } from "@/content/images";

/**
 * Image slot. Until a licensed photograph is added in src/content/images.ts,
 * renders a navy plate naming the shot that is needed (brief 5.5).
 */
export default function Photo({ slot, ratio = "4 / 3", priority = false, sizes = "(min-width: 960px) 45vw, 100vw" }: {
  slot: ImageKey;
  ratio?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const img = images[slot];
  const style = { "--ratio": ratio } as React.CSSProperties;
  if (img.src) {
    return (
      <figure className="photo" style={style}>
        <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority} />
      </figure>
    );
  }
  return (
    <div className="photo photo--pending" style={style} role="img" aria-label={img.alt}>
      <span className="photo__caption" aria-hidden="true">
        <b>Photograph pending</b>
        <span>{img.alt}</span>
      </span>
    </div>
  );
}
