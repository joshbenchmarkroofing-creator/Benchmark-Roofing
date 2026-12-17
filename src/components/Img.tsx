import Image from "next/image";
import clsx from "clsx";
import { images, type ImageKey } from "@/config/images";

type Props = {
  name: ImageKey;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  alt?: string;
};

/** Photo from the shared library (src/config/images.ts). */
export function Img({ name, className, sizes = "100vw", priority, fill = true, alt }: Props) {
  const p = images[name];
  if (fill) {
    return (
      <Image
        src={p.src}
        alt={alt ?? p.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={clsx("object-cover", className)}
      />
    );
  }
  return (
    <Image src={p.src} alt={alt ?? p.alt} width={p.width} height={p.height} sizes={sizes} priority={priority} className={className} />
  );
}
