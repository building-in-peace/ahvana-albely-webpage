"use client";

import { useEffect, useRef } from "react";

const LINES: { text: string; top: string; left: string; rotate: string; max?: string }[] = [
  { text: "The mushrooms glowed only when I wasn't looking at them.", top: "118vh", left: "6%", rotate: "-6deg" },
  { text: "Nothing was lost there, only resting.", top: "155vh", left: "58%", rotate: "4deg" },
  { text: "What we keep folded up doesn't have to be shouted to be set free.", top: "198vh", left: "10%", rotate: "-2deg", max: "22rem" },
  { text: "Remembering can be small and warm and many.", top: "248vh", left: "52%", rotate: "5deg" },
  { text: "Maybe a good morning is not a sound, but a small rearrangement.", top: "300vh", left: "8%", rotate: "-3deg", max: "22rem" },
  { text: "Maybe letting go is just another way of ripening.", top: "355vh", left: "48%", rotate: "3deg" },
  { text: "Even holding still can be a kind of flight.", top: "410vh", left: "14%", rotate: "-5deg" },
  { text: "So the sea would never forget how to rest.", top: "470vh", left: "54%", rotate: "2deg" },
  { text: "For once, the place beyond a door had asked nothing of me.", top: "530vh", left: "12%", rotate: "-4deg", max: "22rem" },
  { text: "I woke up wanting to leave more room in my questions.", top: "590vh", left: "46%", rotate: "3deg" },
];

function preferReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function coarsePointer() {
  return window.matchMedia("(hover: none), (pointer: coarse)").matches;
}

export default function DreamLight() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (preferReducedMotion()) {
      el.dataset.mode = "still";
      return;
    }

    let x = window.innerWidth * 0.55;
    let y = window.innerHeight * 0.4;
    let tx = x;
    let ty = y;
    let raf = 0;
    let t0 = performance.now();
    const touch = coarsePointer();
    el.dataset.mode = touch ? "drift" : "follow";

    const set = () => {
      el.style.setProperty("--lx", `${x + window.scrollX}px`);
      el.style.setProperty("--ly", `${y + window.scrollY}px`);
    };

    const tick = (now: number) => {
      if (touch) {
        const t = (now - t0) / 1000;
        tx = window.innerWidth * (0.5 + Math.sin(t * 0.23) * 0.28);
        ty = window.innerHeight * (0.42 + Math.cos(t * 0.17) * 0.22);
      }
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      set();
      raf = window.requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  const nodes = LINES.map((line) => (
    <p
      key={line.text}
      style={{
        top: line.top,
        left: line.left,
        transform: `rotate(${line.rotate})`,
        maxWidth: line.max ?? "18rem",
      }}
    >
      {line.text}
    </p>
  ));

  return (
    <div ref={rootRef} className="dreamlight" aria-hidden="true">
      <div className="dreamlight__idle">{nodes}</div>
      <div className="dreamlight__reveal">{nodes}</div>
    </div>
  );
}
