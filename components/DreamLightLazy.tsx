"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const DreamLight = dynamic(() => import("./DreamLight"), { ssr: false });

/** Load the cursor-light after first paint so it does not compete with LCP. */
export default function DreamLightLazy() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const start = () => setReady(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(start, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = window.setTimeout(start, 800);
    return () => window.clearTimeout(t);
  }, []);

  return ready ? <DreamLight /> : null;
}
