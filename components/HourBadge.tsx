"use client";

import { useEffect, useState } from "react";
import { DEFAULT_HOUR, HOURS, periodInWarsaw, type HourPeriod } from "@/content/hours";

export default function HourBadge({ slug }: { slug: string }) {
  const [period, setPeriod] = useState<HourPeriod>(DEFAULT_HOUR);

  useEffect(() => {
    const apply = () => setPeriod(periodInWarsaw());
    apply();
    const id = window.setInterval(apply, 60_000);
    return () => window.clearInterval(id);
  }, []);

  if (HOURS[period].dreamSlug !== slug) return null;
  return <p className="card__hour">For this hour</p>;
}
