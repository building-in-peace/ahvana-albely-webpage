"use client";

import { useEffect, useRef, useState } from "react";
import { basePath } from "@/lib";

export type VideoRatio = "16x9" | "9x16";
export type VideoRatioChoice = "auto" | VideoRatio;

const POSTER = {
  "16x9": { w: 16, h: 9 },
  "9x16": { w: 9, h: 16 },
} as const;

function videoSrc(ratio: VideoRatio) {
  return `${basePath}/video/forest-downward-${ratio}.mp4`;
}

function posterSrc(ratio: VideoRatio, size: 800 | 1600) {
  return `${basePath}/images/hero/forest-downward-${ratio}-${size}.jpg`;
}

function posterSrcSet(ratio: VideoRatio) {
  return `${posterSrc(ratio, 800)} 800w, ${posterSrc(ratio, 1600)} 1600w`;
}

function pickRatio(): VideoRatio {
  if (typeof window === "undefined") return "16x9";
  return window.matchMedia("(max-aspect-ratio: 1/1)").matches ? "9x16" : "16x9";
}

export default function ClickToPlayVideo({
  variant,
  ratio = "auto",
  title,
  onPlayingChange,
}: {
  variant: "hero" | "inline";
  ratio?: VideoRatioChoice;
  title: string;
  onPlayingChange?: (playing: boolean) => void;
}) {
  const fixed = ratio === "auto" ? null : ratio;
  const [active, setActive] = useState<VideoRatio>(fixed ?? "16x9");
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (fixed) {
      setActive(fixed);
      return;
    }
    const mq = window.matchMedia("(max-aspect-ratio: 1/1)");
    const apply = () => {
      if (!playing) setActive(mq.matches ? "9x16" : "16x9");
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [fixed, playing]);

  useEffect(() => {
    if (!playing || !videoRef.current) return;
    const el = videoRef.current;
    el.src = videoSrc(active);
    const play = el.play();
    if (play) play.catch(() => undefined);
  }, [playing, active]);

  const play = () => {
    setPlaying(true);
    onPlayingChange?.(true);
  };

  const alt = "A forest whose trees grow downward, roots in the sky, a thin sheet of light underfoot";
  const sizes = variant === "hero" ? "100vw" : "(min-width: 700px) 420px, 90vw";
  const wrapClass = variant === "hero" ? "hero__media" : "player__frame";
  const btnClass = variant === "hero" ? "hero__play" : "player__play";

  return (
    <div className={wrapClass}>
      {ready ? null : (
        <picture>
          {fixed ? null : (
            <source media="(max-aspect-ratio: 1/1)" srcSet={posterSrcSet("9x16")} sizes={sizes} />
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={posterSrc(active, 1600)}
            srcSet={posterSrcSet(active)}
            sizes={sizes}
            width={POSTER[active].w}
            height={POSTER[active].h}
            alt={alt}
            loading={variant === "hero" ? "eager" : "lazy"}
            decoding="async"
            {...(variant === "hero" ? { fetchPriority: "high" as const } : {})}
          />
        </picture>
      )}
      {playing ? (
        <video
          ref={videoRef}
          className={variant === "hero" ? "hero__video" : "player__video"}
          controls
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setReady(true)}
          aria-label={title}
        />
      ) : null}
      {playing ? null : (
        <button type="button" className={btnClass} onClick={play} aria-label={`Play the film: ${title}`}>
          <span className="play-icon" aria-hidden="true" />
          <span className="play-label">Play</span>
        </button>
      )}
    </div>
  );
}
