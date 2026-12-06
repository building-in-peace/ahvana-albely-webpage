"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { flushSync } from "react-dom";
import { basePath, type ImgExt } from "@/lib";

export type VideoRatio = "16x9" | "9x16";
export type VideoRatioChoice = "auto" | VideoRatio;

const POSTER = {
  "16x9": { w: 1600, h: 900 },
  "9x16": { w: 900, h: 1600 },
} as const;

const POSTER_SIZES = [400, 800, 1600] as const;
type PosterSize = (typeof POSTER_SIZES)[number];

function videoSrc(film: string, ratio: VideoRatio) {
  return `${basePath}/video/${film}-${ratio}.mp4`;
}

function posterSrc(film: string, ratio: VideoRatio, size: PosterSize, ext: ImgExt = "jpg") {
  return `${basePath}/images/hero/${film}-${ratio}-${size}.${ext}`;
}

function posterSrcSet(film: string, ratio: VideoRatio, ext: ImgExt = "jpg") {
  // 9x16 posters are tall: the w descriptor must be the actual pixel width.
  const widths: Record<PosterSize, number> = ratio === "16x9" ? { 400: 400, 800: 800, 1600: 1600 } : { 400: 225, 800: 450, 1600: 900 };
  return POSTER_SIZES.map((s) => `${posterSrc(film, ratio, s, ext)} ${widths[s]}w`).join(", ");
}

function PosterSources({ film, ratio, sizes, media }: { film: string; ratio: VideoRatio; sizes: string; media?: string }) {
  const mediaProp = media ? { media } : {};
  return (
    <>
      <source type="image/avif" {...mediaProp} srcSet={posterSrcSet(film, ratio, "avif")} sizes={sizes} />
      <source type="image/webp" {...mediaProp} srcSet={posterSrcSet(film, ratio, "webp")} sizes={sizes} />
      {media ? <source type="image/jpeg" {...mediaProp} srcSet={posterSrcSet(film, ratio, "jpg")} sizes={sizes} /> : null}
    </>
  );
}

export default function ClickToPlayVideo({
  variant,
  ratio = "auto",
  title,
  film = "forest-downward",
  alt = "A forest whose trees grow downward, roots in the sky, a thin sheet of light underfoot",
  onPlayingChange,
}: {
  variant: "hero" | "inline";
  ratio?: VideoRatioChoice;
  title: string;
  film?: string;
  alt?: string;
  onPlayingChange?: (playing: boolean) => void;
}) {
  const fixed = ratio === "auto" ? null : ratio;
  const [active, setActive] = useState<VideoRatio>(fixed ?? "16x9");
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [ready, setReady] = useState(false);
  const [posterGone, setPosterGone] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!ready) return;
    const ms = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1400;
    const id = window.setTimeout(() => setPosterGone(true), ms);
    return () => window.clearTimeout(id);
  }, [ready]);

  useEffect(() => {
    if (fixed) {
      setActive(fixed);
      return;
    }
    const mq = window.matchMedia("(max-aspect-ratio: 1/1)");
    const apply = () => {
      if (!started) setActive(mq.matches ? "9x16" : "16x9");
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [fixed, started]);

  useEffect(() => {
    if (!started || !videoRef.current) return;
    const el = videoRef.current;
    if (!el.getAttribute("src")) el.src = videoSrc(film, active);
    el.muted = muted;
    if (paused) el.pause();
    else {
      const play = el.play();
      if (play) play.catch(() => undefined);
    }
  }, [started, active, paused, muted, film]);

  const start = () => {
    flushSync(() => {
      setStarted(true);
      setPaused(false);
    });
    onPlayingChange?.(true);
    const el = videoRef.current;
    if (!el) return;
    if (!el.getAttribute("src")) el.src = videoSrc(film, active);
    el.muted = muted;
    const play = el.play();
    if (play) play.catch(() => undefined);
  };

  const togglePlay = () => {
    if (!started) start();
    else setPaused((value) => !value);
  };

  const onVideoKey = (e: KeyboardEvent<HTMLVideoElement>) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      togglePlay();
    }
  };

  const toggleMute = (e: React.MouseEvent | React.PointerEvent) => {
    e.stopPropagation();
    setMuted((value) => !value);
  };

  const sizes = variant === "hero" ? "100vw" : "(min-width: 700px) 420px, 90vw";
  const wrapClass = variant === "hero" ? "hero__media" : "player__frame";
  const playClass = variant === "hero" ? "hero__play" : "player__play";
  const playLabel = started && paused ? `Resume the film: ${title}` : `Play the film: ${title}`;
  const videoLabel = paused ? `Resume the film: ${title}` : `Pause the film: ${title}`;

  return (
    <div className={wrapClass}>
      {posterGone ? null : (
        <picture className={ready ? "is-fading" : undefined}>
          {fixed ? <PosterSources film={film} ratio={fixed} sizes={sizes} /> : (
            <>
              <PosterSources film={film} ratio="9x16" sizes={sizes} media="(max-aspect-ratio: 1/1)" />
              <PosterSources film={film} ratio="16x9" sizes={sizes} />
            </>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={posterSrc(film, active, 1600)}
            srcSet={posterSrcSet(film, active)}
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
      {started ? (
        <video
          ref={videoRef}
          className={(variant === "hero" ? "hero__video" : "player__video") + (ready ? " is-on" : "")}
          loop
          playsInline
          preload="auto"
          tabIndex={0}
          onCanPlay={() => setReady(true)}
          onClick={togglePlay}
          onKeyDown={onVideoKey}
          aria-label={videoLabel}
        />
      ) : null}
      {!started || paused ? (
        <button type="button" className={playClass} onClick={togglePlay} aria-label={playLabel}>
          <span className="play-icon" aria-hidden="true" />
        </button>
      ) : null}
      {started ? (
        <button
          type="button"
          className="media__sound"
          onClick={toggleMute}
          aria-label={muted ? "Unmute the film" : "Mute the film"}
          aria-pressed={muted}
        >
          <SoundIcon muted={muted} />
        </button>
      ) : null}
    </div>
  );
}

function SoundIcon({ muted }: { muted: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        d="M4 10h3.2L12 6.5v11L7.2 14H4z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {muted ? (
        <path d="M15 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      ) : (
        <>
          <path d="M15.2 9.2a3.2 3.2 0 0 1 0 5.6" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M17.4 7a6 6 0 0 1 0 10" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
