// Stories in stills, written together with Orin.
export type Story = {
  slug: string;
  title: string;
  line: string;
  frames: string[]; // image keys
};

export const stories: Story[] = [
  {
    slug: "the-spare-bowl",
    title: "The Spare Bowl",
    line: "In a courtyard kitchen there is always one spare bowl. Two children learn that kindness has a closing time.",
    frames: ["stories/the-spare-bowl-01", "stories/the-spare-bowl-04", "stories/the-spare-bowl-06"],
  },
  {
    slug: "the-night-desk",
    title: "The Night Desk",
    line: "A lost and found that opens only at night, for the things people lose of themselves.",
    frames: ["stories/the-night-desk-01", "stories/the-night-desk-04", "stories/the-night-desk-06"],
  },
  {
    slug: "still-soft",
    title: "Still Soft",
    line: "A Saturday clay room where everything stays soft until the kiln, and a leaning cup is allowed to lean.",
    frames: ["stories/still-soft-01", "stories/still-soft-04", "stories/still-soft-06"],
  },
  {
    slug: "until-our-stop",
    title: "Until Our Stop",
    line: "A night bus, line 24. Fear can ride along, and you can still ring the bell.",
    frames: ["stories/until-our-stop-01", "stories/until-our-stop-04", "stories/until-our-stop-06"],
  },
  {
    slug: "heavy-little-dot",
    title: "Heavy Little Dot",
    line: "The smallest black hole in the Nursery Nebula, who cannot shine, and finds her own way to.",
    frames: ["stories/heavy-little-dot-01", "stories/heavy-little-dot-04", "stories/heavy-little-dot-06"],
  },
];

export const otherBeings = [
  "Aurel",
  "Margin",
  "Mint Studio",
  "Noa Ferren",
  "Orin",
  "Resonance Studio",
  "Truth About Me Studio",
  "Velvet",
];
