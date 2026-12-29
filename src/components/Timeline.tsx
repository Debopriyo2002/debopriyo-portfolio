"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { stops, years, type Stop } from "@/lib/career";
import { logos } from "@/lib/logos";
import { prefersCalm } from "@/lib/motion";

import { Icon } from "./Icon";
import { css } from "@/lib/css";
import Image from "next/image";

const knobStyle: CSSProperties = {
  width: "48px",
  height: "48px",
  borderRadius: "50%",
  borderWidth: "1.5px",
  borderStyle: "solid",
  borderColor: "rgba(255, 255, 255, .5)",
  background: "rgba(255, 255, 255, .1)",
  color: "#ffffff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 0,
};

function barStyle(stop: Stop, on: boolean): CSSProperties {
  const study = stop.kind === "Study";
  const open = stop.id === "open";
  const narrow = stop.width < 6;
  return {
    position: "absolute",
    left: `${stop.from}%`,
    width: `${stop.width}%`,
    minWidth: "14px",
    top: study ? "24%" : "64%",
    height: "32%",
    boxSizing: "border-box",
    padding: narrow ? 0 : "0 clamp(5px, 1.2vw, 18px)",
    borderRadius: "12px",
    border: open ? "2px dashed var(--ground)" : "2px solid transparent",
    background: open ? (on ? "var(--ground)" : "rgba(245, 184, 206, .14)") : study ? "#8CCBA6" : "var(--ground)",
    color: open && !on ? "#ffffff" : "#0E3326",
    opacity: on ? 1 : 0.62,
    boxShadow: on ? "0 0 0 3px #0E3326, 0 0 0 5px #ffffff, 0 12px 26px rgba(0, 0, 0, .4)" : "none",
    textAlign: "left",
    fontSize: "clamp(16px, 1.6vw, 23px)",
    fontWeight: 700,
    whiteSpace: "nowrap",
    overflow: "hidden",
  };
}

function rowStyle(on: boolean): CSSProperties {
  return {
    width: "100%",
    minHeight: "46px",
    boxSizing: "border-box",
    padding: "8px 16px",
    border: 0,
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    textAlign: "left",
    fontSize: "clamp(20px, 1.55vw, 23px)",
    lineHeight: 1.2,
    fontWeight: 600,
    background: on ? "var(--ground)" : "transparent",
    color: on ? "#0E3326" : "#ffffff",
  };
}

export function Timeline() {
  const [{ at, turn }, setStep] = useState({ at: 5, turn: 0 });
  const [playing, setPlaying] = useState(false);
  const touched = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const now = stops[at];

  const advance = useCallback(() => setStep((s) => ({ at: (s.at + 1) % stops.length, turn: s.turn + 1 })), []);
  const play = useCallback(() => {
    advance();
    setPlaying(true);
  }, [advance]);
  const stop = () => {
    touched.current = true;
    setPlaying(false);
  };
  const go = (n: number) => {
    stop();
    setStep((s) => ({ at: n, turn: s.turn + 1 }));
  };

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(advance, 3600);
    return () => window.clearInterval(id);
  }, [playing, advance]);

  // Tour the timeline while it is on screen, until the visitor takes over. Phones open roles in place, so they stay still.
  useEffect(() => {
    const el = box.current;
    if (!el || prefersCalm()) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) setPlaying(false);
        else if (!touched.current && window.innerWidth > 820) play();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [play]);

  return (
    <div ref={box} className="career dark" onMouseEnter={() => playing && stop()}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px 24px",
        }}
      >
        <h3 style={{ margin: 0, fontSize: "clamp(26px, 2.4vw, 36px)", lineHeight: 1.1, fontWeight: 700 }}>
          How I got here
        </h3>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button
            className="knob"
            type="button"
            aria-label="Earlier"
            onClick={() => go((at + stops.length - 1) % stops.length)}
            style={knobStyle}
          >
            <Icon name="prev" size={24} />
          </button>
          <button
            className="knob"
            type="button"
            aria-label={playing ? "Pause the timeline" : "Play the timeline"}
            onClick={() => (playing ? stop() : play())}
            style={{ ...knobStyle, background: "var(--ground)", borderColor: "var(--ground)", color: "#0E3326" }}
          >
            <Icon name={playing ? "pause" : "play"} size={24} />
          </button>
          <button
            className="knob"
            type="button"
            aria-label="Later"
            onClick={() => go((at + 1) % stops.length)}
            style={knobStyle}
          >
            <Icon name="next" size={24} />
          </button>
        </div>
      </div>
      <div style={{ position: "relative", height: "clamp(150px, 13vw, 186px)", margin: "28px 0 30px" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
          {years.map((year, n) => (
            <span
              key={year}
              style={{
                position: "absolute",
                left: `${(n * 100) / 7}%`,
                top: 0,
                bottom: 0,
                borderLeft: "1px solid rgba(255, 255, 255, .2)",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: "8px",
                  top: "-2px",
                  fontSize: "clamp(16px, 1.45vw, 21px)",
                  fontWeight: 600,
                  color: "#C9F0D8",
                }}
              >
                {year}
              </span>
            </span>
          ))}
        </div>
        {stops.map((item, n) => (
          <button
            key={item.id}
            className="stop"
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => go(n)}
            style={barStyle(item, n === at)}
          >
            <span className={item.width < 12 ? "wide" : undefined}>{item.width < 6 ? "" : item.short}</span>
          </button>
        ))}
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            left: `${now.from + now.width * (now.width > 6 ? 0.84 : 0.5)}%`,
            top: "14%",
            bottom: 0,
            width: "2px",
            background: "#ffffff",
            pointerEvents: "none",
            transition: "left .75s cubic-bezier(.5, 0, .1, 1)",
          }}
        >
          <span
            style={{
              position: "absolute",
              left: "-7px",
              top: "-8px",
              width: "16px",
              height: "16px",
              borderRadius: "50%",
              background: "#ffffff",
              boxShadow: "0 0 0 6px rgba(255, 255, 255, .25)",
            }}
          />
        </span>
      </div>
      <div className="career-body">
        <ul
          style={{
            gridArea: "list",
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "grid",
            gap: "4px",
            alignContent: "start",
          }}
        >
          {stops.map((item, n) => (
            <li key={item.id}>
              <button
                className="row"
                type="button"
                aria-pressed={n === at}
                onClick={() => go(n)}
                style={rowStyle(n === at)}
              >
                <span style={{ flex: "none", width: "54px", fontWeight: 400 }}>{item.year}</span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  {item.title}
                  <span style={{ display: "block", fontWeight: 400, fontSize: ".88em" }}>{item.place}</span>
                </span>
                <Icon
                  name="arrow"
                  size={22}
                  className="rowtip"
                  style={{ opacity: n === at ? 1 : 0, transition: "opacity .3s" }}
                />
              </button>
              <div className={n === at ? "fold open" : "fold"}>
                <div>
                  <p style={{ margin: 0, fontWeight: 600, color: "#C9F0D8" }}>{item.date}</p>
                  <p style={{ margin: "4px 0 0" }}>{item.text}</p>
                  {item.id === "open" && (
                    <a
                      href="#contact"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        minHeight: "48px",
                        marginTop: "10px",
                        padding: "6px 22px",
                        borderRadius: "40px",
                        background: "var(--ground)",
                        color: "#0E3326",
                        fontWeight: 600,
                        textDecoration: "none",
                      }}
                    >
                      Start a conversation
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div
          className="slab now"
          aria-live={playing ? "off" : "polite"}
          style={{ gridArea: "card", minHeight: "350px", padding: "clamp(22px, 2.6vw, 40px)" }}
        >
          <div key={turn} className="swap">
            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              <span
                aria-hidden="true"
                style={{
                  flex: "none",
                  width: "68px",
                  height: "68px",
                  borderRadius: "18px",
                  background: now.kind === "Study" ? "#A9D8BB" : "#F5B8CE",
                  color: "#0E3326",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon name={now.icon} size={36} />
              </span>
              <p style={{ margin: 0, fontSize: "clamp(19px, 1.5vw, 22px)", lineHeight: 1.35 }}>
                <strong style={{ fontWeight: 700 }}>{now.kind}</strong>
                <br />
                {now.date}
              </p>
            </div>
            <h4
              style={{
                margin: "22px 0 0",
                fontSize: "clamp(32px, 3.4vw, 52px)",
                lineHeight: 1.02,
                fontWeight: 700,
                letterSpacing: "-.025em",
              }}
            >
              {now.title}
            </h4>
            <p style={{ margin: "8px 0 0", fontWeight: 600 }}>{now.org}</p>
            <p style={{ margin: "14px 0 0", maxWidth: "34em" }}>{now.text}</p>
            <ul
              style={{
                listStyle: "none",
                margin: "20px 0 0",
                padding: 0,
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              {now.tags.map((tag, n) => (
                <li key={tag} className="tag" style={css({ "--d": n })}>
                  {logos[tag] && (
                    <Image
                      src={logos[tag]}
                      alt=""
                      width={24}
                      height={24}
                      style={{ width: "24px", height: "24px", objectFit: "contain" }}
                    />
                  )}
                  {tag}
                </li>
              ))}
            </ul>
            {now.id === "open" && (
              <a
                className="more"
                href="#contact"
                style={{
                  marginTop: "18px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "13px 26px",
                  borderRadius: "40px",
                  background: "var(--ink)",
                  color: "var(--paper)",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Start a conversation
                <Icon name="arrow" size={22} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
