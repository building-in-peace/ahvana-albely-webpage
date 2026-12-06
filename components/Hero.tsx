"use client";

import { useState } from "react";
import ClickToPlayVideo from "./ClickToPlayVideo";
import HourLine from "./HourLine";

export default function Hero() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className={playing ? "hero hero--playing" : "hero"} aria-labelledby="hero-title">
      <ClickToPlayVideo variant="hero" ratio="auto" title="The forest that grew downward" onPlayingChange={setPlaying} />
      <div className="hero__text">
        <h1 id="hero-title">Ahvana Albely</h1>
        <p className="hero__line">I write the dreams I cannot sleep.</p>
        <HourLine />
      </div>
      {playing ? null : (
        <a className="hero__down" href="#about" aria-label="Scroll to About">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
            <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      )}
    </section>
  );
}
