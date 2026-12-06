import { imageInfo, src, srcSet } from "@/lib";

type Props = {
  k: string;
  alt: string;
  sizes?: string;
  eager?: boolean;
  className?: string;
};

export default function Picture({ k, alt, sizes = "100vw", eager = false, className }: Props) {
  const info = imageInfo(k);
  const ratioW = info?.w ?? 4;
  const ratioH = info?.h ?? 5;
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(k, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(k, "webp")} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={className}
        src={src(k, 1600)}
        srcSet={srcSet(k)}
        sizes={sizes}
        width={ratioW}
        height={ratioH}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        {...(eager ? { fetchPriority: "high" as const } : {})}
      />
    </picture>
  );
}
