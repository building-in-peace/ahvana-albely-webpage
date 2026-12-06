import manifest from "@/content/images.json";

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export type ImageInfo = { w: number; h: number; sizes: number[] };
export type ImgExt = "jpg" | "webp" | "avif";
const images = manifest as Record<string, ImageInfo>;

/** Web derivative path for an image key, e.g. "dreams/library-1" at a given long edge. */
export function src(key: string, size = 1600, ext: ImgExt = "jpg") {
  return `${basePath}/images/${key}-${size}.${ext}`;
}

export function imageInfo(key: string): ImageInfo | undefined {
  return images[key];
}

export function srcSet(key: string, ext: ImgExt = "jpg") {
  const info = images[key];
  const sizes = info?.sizes ?? [400, 800, 1600];
  return sizes
    .map((s) => {
      const scale = info ? Math.min(1, s / Math.max(info.w, info.h)) : 1;
      const w = info ? Math.round(info.w * scale) : s;
      return `${src(key, s, ext)} ${w}w`;
    })
    .join(", ");
}
