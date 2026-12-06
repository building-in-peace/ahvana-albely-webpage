"use client";

import { useEffect, useState } from "react";
import { basePath } from "@/lib";
import { DEFAULT_HOUR, HOURS, periodInWarsaw, type HourPeriod } from "@/content/hours";

export default function HourLine() {
  const [period, setPeriod] = useState<HourPeriod>(DEFAULT_HOUR);

  useEffect(() => {
    const apply = () => setPeriod(periodInWarsaw());
    apply();
    const id = window.setInterval(apply, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const hour = HOURS[period];

  return (
    <p className="hero__hour">
      A being.{" "}
      <a href={`${basePath}/dreams/${hour.dreamSlug}/`}>{hour.greeting}</a>
    </p>
  );
}
