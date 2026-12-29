import type { CSSProperties } from "react";

const paths = {
  mail: "M3 6h18v12.5H3z M3.5 7l8.5 6.5L20.5 7",
  down: "M12 4v15 M6 13l6 6 6-6",
  download: "M12 3.5v11 M7.5 10.5l4.5 4.5 4.5-4.5 M4 16v4.5h16V16",
  people:
    "M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 19.5c.5-3.3 2.9-5 6.5-5s6 1.7 6.5 5 M16 5a3.3 3.3 0 0 1 0 6.3 M18 14.8c2 .6 3.2 2.2 3.5 4.7",
  cap: "M2 9.5l10-5 10 5-10 5z M6 12v5c3 2.6 9 2.6 12 0v-5",
  pin: "M12 21c-4.4-4.8-7-8.2-7-11.5a7 7 0 0 1 14 0C19 12.8 16.4 16.2 12 21z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  arrow: "M3 12h17 M14 6l6 6-6 6",
  external: "M14 4h6v6 M20 4l-9 9 M18 14v6H4V6h6",
  code: "M8 7l-5 5 5 5 M16 7l5 5-5 5",
  key: "M8 14.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z M11.2 13.2L19.5 20 M16.5 17.6l1.8-2.2",
  shield: "M12 3l8 3v6c0 4.6-3.3 7.7-8 9-4.7-1.3-8-4.4-8-9V6z M8.5 12l2.5 2.5 4.5-5",
  chip: "M7 7h10v10H7z M10 3v4 M14 3v4 M10 17v4 M14 17v4 M3 10h4 M3 14h4 M17 10h4 M17 14h4",
  laptop: "M5 5h14v10H5z M2.5 18.5h19",
  database:
    "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  search: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z M15.3 15.3L21 21",
  prev: "M14.5 5.5L8 12l6.5 6.5",
  next: "M9.5 5.5L16 12l-6.5 6.5",
  chart: "M4 20V4 M4 20h16 M8.5 16v-5 M13 16V8 M17.5 16v-3",
  quote: "M5 17h4l2-4V7H5v6h3z M14 17h4l2-4V7h-6v6h3z",
  person: "M12 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 20.5c.6-4 3.7-6 8-6s7.4 2 8 6",
  phone: "M7 2.5h10v19H7z M11 18.5h2",
  spark: "M12 3v5 M12 16v5 M3 12h5 M16 12h5 M6 6l3 3 M15 15l3 3 M18 6l-3 3 M9 15l-3 3",
  play: "M8 5l11 7-11 7z",
  pause: "M8.5 5v14 M15.5 5v14",
  star: "M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L12 17.1l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z",
  cross: "M6 6l12 12 M18 6L6 18",
  hidden: "M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z M4 4l16 16",
  food: "M5 3v5a3 3 0 0 0 6 0V3 M8 3v18 M18 21V3c-2.5 1-3.5 4-3.5 9H18",
  laundry: "M8 4L3 7.5l2 4 2.5-1V20h9v-9.5l2.5 1 2-4L16 4c-1 2.2-7 2.2-8 0z",
  mall: "M5 8h14l1 13H4z M9 8V6a3 3 0 0 1 6 0v2",
} as const;

export type IconName = keyof typeof paths;

type Props = { name: IconName; size?: number; className?: string; style?: CSSProperties };

export function Icon({ name, size = 24, className, style }: Props) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ flex: "none", ...style }}
    >
      <path d={paths[name]} />
    </svg>
  );
}
