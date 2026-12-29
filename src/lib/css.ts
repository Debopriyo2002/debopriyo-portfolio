import type { CSSProperties } from "react";

/** Lets a style object carry CSS custom properties such as "--d". */
export const css = (style: CSSProperties & Record<`--${string}`, string | number>) => style as CSSProperties;
