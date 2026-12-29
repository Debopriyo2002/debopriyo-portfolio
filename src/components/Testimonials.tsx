"use client";

import { useState } from "react";
import { testimonials } from "@/lib/testimonials";

import { Icon } from "./Icon";
import { Orb } from "./Orb";

export function Testimonials() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="words"
      aria-labelledby="h-words"
      className="dark"
      style={{
        position: "relative",
        isolation: "isolate",
        overflow: "clip",
        background: "#081A14",
        color: "#ffffff",
        padding: "clamp(64px, 7vw, 108px) 0",
      }}
    >
      <div aria-hidden="true" style={{ position: "absolute", zIndex: -1, inset: 0 }}>
        <Orb x="4%" y="30%" size="min(520px, 100vw)" color="var(--ground)" opacity={0.4} />
        <Orb x="42%" y="-6%" size="min(480px, 90vw)" color="#8CCBA6" opacity={0.34} reverse />
        <Orb x="70%" y="44%" size="min(560px, 100vw)" color="#960B30" opacity={0.75} />
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "16px 40px",
          alignItems: "flex-end",
          justifyContent: "space-between",
          padding: "0 clamp(20px, 4vw, 56px)",
        }}
      >
        <h2
          id="h-words"
          className="up"
          style={{
            margin: 0,
            fontSize: "clamp(46px, 6.4vw, 96px)",
            lineHeight: 0.94,
            fontWeight: 700,
            fontStretch: "125%",
            letterSpacing: "-.04em",
          }}
        >
          What people say
        </h2>
        <button
          className="glass"
          type="button"
          onClick={() => setPaused((was) => !was)}
          aria-pressed={paused}
          style={{
            minHeight: "48px",
            padding: "10px 22px",
            borderRadius: "40px",
            color: "#ffffff",
            fontSize: "clamp(19px, 1.5vw, 22px)",
            fontWeight: 600,
          }}
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <div
        className="belts"
        style={{
          marginTop: "clamp(32px, 4vw, 56px)",
          overflow: "hidden",
          display: "grid",
          gap: "22px",
          padding: "8px 0 30px",
        }}
      >
        <ul
          className="belt"
          style={{ listStyle: "none", margin: 0, padding: 0, animationPlayState: paused ? "paused" : undefined }}
        >
          {[...testimonials, ...testimonials].map((q, k) => (
            <li
              key={k}
              aria-hidden={k >= testimonials.length}
              style={{
                flex: "none",
                width: "clamp(300px, 36vw, 580px)",
                paddingRight: "22px",
                boxSizing: "border-box",
              }}
            >
              <div
                className="glass calmglass say"
                style={{
                  height: "100%",
                  boxSizing: "border-box",
                  minHeight: "clamp(270px, 24vw, 360px)",
                  padding: "clamp(24px, 2.6vw, 42px)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "30px",
                }}
              >
                <div>
                  <span style={{ color: "var(--ground)", display: "block" }}>
                    <Icon name="quote" size={40} />
                  </span>
                  <blockquote
                    style={{
                      margin: "14px 0 0",
                      fontSize: "clamp(22px, 1.8vw, 28px)",
                      lineHeight: 1.34,
                      fontWeight: 600,
                    }}
                  >
                    {q.text}
                  </blockquote>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      flex: "none",
                      width: "56px",
                      height: "56px",
                      boxSizing: "border-box",
                      borderRadius: "50%",
                      background: "var(--ground)",
                      color: "#0E3326",
                      fontSize: "21px",
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {q.initials || <Icon name="person" size={28} />}
                  </span>
                  <p style={{ margin: 0, fontSize: "clamp(19px, 1.5vw, 22px)", lineHeight: 1.3 }}>
                    <strong style={{ fontWeight: 700 }}>{q.name}</strong>
                    <br />
                    {q.role}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
