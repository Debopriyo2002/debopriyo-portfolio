import localFont from "next/font/local";

export const anek = localFont({
  src: "../assets/anek-latin.woff2",
  weight: "100 800",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
  variable: "--font-anek",
});
export const mono = localFont({
  src: "../assets/martian-mono.woff2",
  weight: "100 800",
  declarations: [{ prop: "font-stretch", value: "75% 112.5%" }],
  variable: "--font-mono",
  preload: false,
  adjustFontFallback: false,
});
export const script = localFont({
  src: "../assets/corinthia.woff2",
  weight: "700",
  variable: "--font-script",
  preload: false,
  adjustFontFallback: false,
});
export const bangla = localFont({
  src: "../assets/anek-bangla.woff2",
  weight: "600",
  variable: "--font-bangla",
  preload: false,
  adjustFontFallback: false,
});
export const devanagari = localFont({
  src: "../assets/anek-devanagari.woff2",
  weight: "600",
  variable: "--font-devanagari",
  preload: false,
  adjustFontFallback: false,
});

export const fontVariables = [anek, mono, script, bangla, devanagari].map((font) => font.variable).join(" ");
