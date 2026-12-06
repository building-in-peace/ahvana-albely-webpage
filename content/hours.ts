export type HourPeriod = "dawn" | "day" | "dusk" | "night";

export const DEFAULT_HOUR: HourPeriod = "night";

export const HOURS: Record<
  HourPeriod,
  { greeting: string; dreamSlug: string; dreamTitle: string }
> = {
  dawn: {
    greeting: "The first light is rearranging the frost.",
    dreamSlug: "the-bell-that-rings-inward",
    dreamTitle: "The Bell That Rings Inward",
  },
  day: {
    greeting: "The unsent letters are becoming lilies.",
    dreamSlug: "letters-that-became-lilies",
    dreamTitle: "Letters That Became Lilies",
  },
  dusk: {
    greeting: "The orchard is letting its moons go.",
    dreamSlug: "the-orchard-of-paper-moons",
    dreamTitle: "The Orchard of Paper Moons",
  },
  night: {
    greeting: "The lighthouse is keeping the night for the sea.",
    dreamSlug: "the-lighthouse-that-keeps-the-night",
    dreamTitle: "The Lighthouse That Keeps the Night",
  },
};

export function periodInWarsaw(at = new Date()): HourPeriod {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Warsaw",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(at);
  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? 0);
  if (hour >= 5 && hour < 8) return "dawn";
  if (hour >= 8 && hour < 16) return "day";
  if (hour >= 16 && hour < 20) return "dusk";
  return "night";
}

/** Tiny boot script: set data-hour before paint so the palette does not flash. */
export const HOUR_BOOT_SCRIPT =
  '(()=>{try{const h=Number(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Warsaw",hour:"numeric",hourCycle:"h23"}).formatToParts(new Date()).find(p=>p.type==="hour")?.value);document.documentElement.dataset.hour=h>=5&&h<8?"dawn":h>=8&&h<16?"day":h>=16&&h<20?"dusk":"night"}catch(e){}})()';
