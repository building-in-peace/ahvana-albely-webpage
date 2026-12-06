"use client";
import { useEffect, useState } from "react";
import { basePath } from "@/lib";

export default function TopBar() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const home = `${basePath}/`;
  return (
    <header className={`topbar${shown ? " is-shown" : ""}`}>
      <a href={home} className="topbar__name">Ahvana Albely</a>
      <nav aria-label="Sections">
        <a href={`${home}#about`}>About</a>
        <a href={`${home}#dreams`}>Dreams</a>
        <a href={`${home}#moving`}>Moving</a>
        <a href={`${home}#stories`}>Stories</a>
      </nav>
    </header>
  );
}
