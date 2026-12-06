"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { src } from "@/lib";
import Picture from "./Picture";

export type LightboxItem = { k: string; alt: string; caption?: string };

export default function LightboxGallery({
  items,
  className = "gallery",
  sizes = "(min-width: 900px) 33vw, 50vw",
}: {
  items: LightboxItem[];
  className?: string;
  sizes?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const show = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setOpen(i);
  };
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open !== null && !dlg.open) dlg.showModal();
    if (open === null && dlg.open) {
      dlg.close();
      lastFocus.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const cur = open !== null ? items[open] : null;

  return (
    <>
      <ul className={className}>
        {items.map((it, i) => (
          <li key={it.k}>
            <button type="button" className="gallery__btn" onClick={() => show(i)} aria-label={`Open: ${it.alt}`}>
              <Picture k={it.k} alt={it.alt} sizes={sizes} />
            </button>
            {it.caption ? <p className="gallery__cap">{it.caption}</p> : null}
          </li>
        ))}
      </ul>
      <dialog ref={dialogRef} className="lightbox" onClose={close} onClick={(e) => e.target === e.currentTarget && close()}>
        {cur ? (
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src(cur.k, 1600)} alt={cur.alt} />
            <figcaption>{cur.caption ?? cur.alt}</figcaption>
          </figure>
        ) : null}
        <div className="lightbox__ctrl">
          {items.length > 1 ? (
            <>
              <button type="button" onClick={() => step(-1)} aria-label="Previous image">←</button>
              <button type="button" onClick={() => step(1)} aria-label="Next image">→</button>
            </>
          ) : null}
          <button type="button" onClick={close} aria-label="Close" autoFocus>Close</button>
        </div>
      </dialog>
    </>
  );
}
