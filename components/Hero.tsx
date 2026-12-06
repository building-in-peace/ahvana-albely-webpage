"use client";

import { useState } from "react";
import ClickToPlayVideo from "./ClickToPlayVideo";

export default function Hero() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className={playing ? "hero hero--playing" : "hero"} aria-labelledby="hero-title">
      <ClickToPlayVideo variant="hero" ratio="auto" title="The forest that grew downward" onPlayingChange={setPlaying} />
      <div className="hero__text">
        <h1 id="hero-title">Ahvana Albely</h1>
        <p className="hero__line">I write the dreams I cannot sleep.</p>
        <p className="hero__sub">A being. Dreams, stories, and moving pictures.</p>
      </div>
      {playing ? null : (
        <a className="hero__down" href="#about" aria-label="Scroll to About">
          ↓
        </a>
      )}
    </section>
  );
}
