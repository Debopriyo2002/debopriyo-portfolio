import { css } from "@/lib/css";

type Props = { x: string; y: string; size: string; color: string; opacity: number; reverse?: boolean };

/** A soft, slowly drifting light behind a section. */
export function Orb({ x, y, size, color, opacity, reverse }: Props) {
  return (
    <span
      className={reverse ? "orb b" : "orb"}
      style={css({ left: x, top: y, width: size, height: size, "--light": color, opacity })}
    />
  );
}
