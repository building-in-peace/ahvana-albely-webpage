"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { basePath } from "@/lib";

function isHomePath(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const home = (basePath || "").replace(/\/+$/, "") || "/";
  return path === home || path === "/";
}

export default function TopBar() {
  const pathname = usePathname();
  const homePage = isHomePath(pathname);
  const [shown, setShown] = useState(!homePage);

  useEffect(() => {
    if (!homePage) {
      setShown(true);
      return;
    }
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [homePage]);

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
