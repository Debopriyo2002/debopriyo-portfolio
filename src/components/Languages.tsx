"use client";

import { useState, type CSSProperties } from "react";

/** The Bengali and Hindi fonts hold only the letters below. To change those words, add the full Anek fonts again. */
const languages = [
  {
    name: "Bengali",
    level: "Native",
    strength: 4,
    glyph: "অ",
    hello: "নমস্কার",
    lang: "bn",
    font: "var(--font-bangla), sans-serif",
  },
  { name: "English", level: "Professional", strength: 3, glyph: "A", hello: "Hello", lang: "en", font: "inherit" },
  {
    name: "Hindi",
    level: "Basic",
    strength: 1,
    glyph: "ह",
    hello: "नमस्ते",
    lang: "hi",
    font: "var(--font-devanagari), sans-serif",
  },
  { name: "French", level: "Intermediate", strength: 2, glyph: "Fr", hello: "Bonjour", lang: "fr", font: "inherit" },
];

function cardStyle(on: boolean): CSSProperties {
  return {
    minWidth: 0,
    padding: "16px 16px 18px",
    borderRadius: "18px",
    border: `1.5px solid ${on ? "var(--ink)" : "var(--line)"}`,
    background: on ? "var(--ink)" : "var(--tile)",
    color: on ? "var(--paper)" : "var(--ink)",
    boxShadow: "0 5px 0 -1px var(--edge), 0 6px 0 0 var(--line)",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: "8px",
    textAlign: "left",
    fontSize: "clamp(19px, 1.5vw, 22px)",
  };
}

export function Languages() {
  const [active, setActive] = useState("");

  return (
    <div
      className="slab"
      style={{ padding: "clamp(20px, 2.4vw, 36px)", minWidth: 0, display: "flex", flexDirection: "column" }}
    >
      <h3 style={{ margin: 0, fontSize: "clamp(26px, 2.4vw, 36px)", lineHeight: 1.1, fontWeight: 700 }}>
        Languages I speak
      </h3>
      <p style={{ margin: "6px 0 0" }}>Tap one to say hello.</p>
      <div className="speak">
        {languages.map((g) => {
          const on = active === g.name;
          const say = () => setActive(g.name);
          return (
            <button
              key={g.name}
              className="tongue"
              type="button"
              aria-pressed={on}
              onMouseEnter={say}
              onFocus={say}
              onClick={say}
              style={cardStyle(on)}
            >
              <span
                lang={g.lang}
                style={{
                  fontFamily: g.font,
                  fontSize: on ? "clamp(30px, 2.5vw, 36px)" : "clamp(52px, 4.6vw, 68px)",
                  lineHeight: "84px",
                  height: "84px",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  transition: "font-size .3s cubic-bezier(.2, 1.3, .4, 1)",
                }}
              >
                {on ? g.hello : g.glyph}
              </span>
              <span
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: "0 8px",
                  width: "100%",
                }}
              >
                <strong style={{ fontSize: "23px", fontWeight: 700 }}>{g.name}</strong>
                <span style={{ fontSize: "clamp(18px, 1.45vw, 21px)" }}>{g.level}</span>
              </span>
              <span
                aria-hidden="true"
                style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "5px", width: "100%" }}
              >
                {[1, 2, 3, 4].map((n) => (
                  <span
                    key={n}
                    className="bar"
                    style={{
                      height: "8px",
                      borderRadius: "8px",
                      background:
                        n <= g.strength ? (on ? "var(--accent)" : "var(--ink)") : on ? "var(--onoff)" : "var(--line)",
                    }}
                  />
                ))}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
