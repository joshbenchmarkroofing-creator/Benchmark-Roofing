import photos from "./photos.generated";

type Props = React.ImgHTMLAttributes<HTMLImageElement> & {
  src: string; fill?: boolean; priority?: boolean; sizes?: string; quality?: number; unoptimized?: boolean;
};

export default function Image({ src, fill, priority, style, quality: _q, unoptimized: _u, ...rest }: Props) {
  void _q; void _u;
  const file = String(src).split("/").pop()!;
  return (
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    <img
      {...rest}
      src={(photos as Record<string, string>)[file] ?? src}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      style={fill ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style } : style}
    />
  );
}
