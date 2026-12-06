"use client";

import { useEffect } from "react";
import { periodInWarsaw } from "@/content/hours";

/** Keeps data-hour current after the boot script, and if the script did not run. */
export default function HourEnhance() {
  useEffect(() => {
    const apply = () => {
      document.documentElement.dataset.hour = periodInWarsaw();
    };
    apply();
    const id = window.setInterval(apply, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return null;
}
