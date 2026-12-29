"use client";

import { useState, type CSSProperties } from "react";
import { type IconName } from "./Icon";

import { newTab } from "@/lib/site";
import { Icon } from "./Icon";

type Room = "A" | "B" | "C";
type Kind = "Food" | "Laundry" | "Mall";

const kinds: Record<Kind, IconName> = { Food: "food", Laundry: "laundry", Mall: "mall" };
const rooms: Record<Room, [number, number]> = { A: [17, 22], B: [52, 26], C: [84, 60] };
const places: [Kind, number, number][] = [
  ["Food", 38, 10],
  ["Food", 84, 84],
  ["Laundry", 14, 62],
  ["Laundry", 62, 40],
  ["Mall", 50, 88],
  ["Mall", 86, 34],
];

const placeStyle: CSSProperties = {
  position: "absolute",
  padding: "4px 12px",
  background: "var(--paper)",
  border: "2px solid var(--ink)",
  fontSize: "clamp(17px, 1.3vw, 20px)",
  fontWeight: 600,
  transition: "transform .3s cubic-bezier(.2,1.2,.4,1)",
};
const roomStyle: CSSProperties = {
  position: "absolute",
  transform: "translate(-50%, -50%)",
  minHeight: "46px",
  padding: "8px 18px",
  borderRadius: "40px",
  border: "2px solid var(--red)",
  fontSize: "clamp(19px, 1.5vw, 22px)",
  fontWeight: 700,
  whiteSpace: "nowrap",
  transition: "background .2s, color .2s",
};

/** Index of the closest place of one kind to the chosen room. */
function nearest(kind: Kind, room: Room) {
  const [rx, ry] = rooms[room];
  let best = -1;
  let distance = Infinity;
  places.forEach(([k, x, y], n) => {
    const d = Math.hypot(x - rx, y - ry);
    if (k === kind && d < distance) [best, distance] = [n, d];
  });
  return best;
}

export function Roomies() {
  const [room, setRoom] = useState<Room>("A");
  const [show, setShow] = useState<Record<Kind, boolean>>({ Food: true, Laundry: true, Mall: false });

  return (
    <section
      id="roomies"
      aria-labelledby="h-roomies"
      style={{ padding: "clamp(64px, 8vw, 120px) clamp(20px, 4vw, 56px)" }}
    >
      <div style={{ display: "flex", flexWrap: "wrap-reverse", gap: "48px 64px", alignItems: "center" }}>
        <div style={{ flex: "1.35 1 340px", minWidth: 0 }}>
          <div
            className="portrait"
            style={{
              position: "relative",
              height: "clamp(380px, 38vw, 540px)",
              background: "var(--map)",
              overflow: "hidden",
            }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            >
              <path d="M66 0 L100 0 L100 22 L74 26 Z" fill="var(--park)" />
              <g stroke="var(--road)" fill="none">
                <path d="M-2 40 C 30 34 60 52 102 44" strokeWidth="22" vectorEffect="non-scaling-stroke" />
                <path d="M30 -2 C 36 30 26 70 34 102" strokeWidth="16" vectorEffect="non-scaling-stroke" />
                <path d="M70 -2 C 74 40 66 70 72 102" strokeWidth="16" vectorEffect="non-scaling-stroke" />
                <path d="M-2 76 L102 72" strokeWidth="12" vectorEffect="non-scaling-stroke" />
              </g>
              {places.map(([kind, x, y], n) => (
                <line
                  key={n}
                  x1={rooms[room][0]}
                  y1={rooms[room][1]}
                  x2={x}
                  y2={y}
                  stroke="var(--red)"
                  strokeWidth="3"
                  vectorEffect="non-scaling-stroke"
                  style={{ opacity: show[kind] && nearest(kind, room) === n ? 1 : 0, transition: "opacity .35s" }}
                />
              ))}
            </svg>
            <div
              style={{
                position: "absolute",
                left: "41%",
                top: "55%",
                width: "22%",
                height: "13%",
                background: "var(--ink)",
                color: "var(--paper)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 600,
                fontSize: "clamp(19px, 1.5vw, 22px)",
              }}
            >
              College
            </div>
            {places.map(([kind, x, y], n) => (
              <div
                key={n}
                style={{
                  ...placeStyle,
                  left: `${x}%`,
                  top: `${y}%`,
                  transform: `translate(-50%, -50%) scale(${show[kind] ? 1 : 0})`,
                }}
              >
                {kind}
              </div>
            ))}
            {(Object.keys(rooms) as Room[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setRoom(id)}
                aria-pressed={id === room}
                style={{
                  ...roomStyle,
                  left: `${rooms[id][0]}%`,
                  top: `${rooms[id][1]}%`,
                  background: id === room ? "var(--red)" : "var(--paper)",
                  color: id === room ? "var(--onred)" : "var(--red)",
                }}
              >
                Room {id}
              </button>
            ))}
          </div>
          <p style={{ margin: "10px 0 0", fontSize: "clamp(17px, 1.3vw, 20px)" }}>
            This is a sketch. Roomies itself uses Google Maps.
          </p>
        </div>
        <div style={{ flex: "1 1 320px" }}>
          <h3
            id="h-roomies"
            className="up"
            style={{
              margin: 0,
              fontSize: "clamp(48px, 6.4vw, 96px)",
              lineHeight: 0.92,
              fontWeight: 700,
              fontStretch: "125%",
              letterSpacing: "-.04em",
            }}
          >
            Roomies <span className="sub">PG and flat finder for students</span>
          </h3>
          <p style={{ margin: "20px 0 0", maxWidth: "30em" }}>
            Helps students find a PG room or flat near college, and shows what’s around it before they visit. Pick a
            room, then what matters to you.
          </p>
          <div
            role="group"
            aria-label="Show nearby"
            style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "24px" }}
          >
            {(Object.keys(kinds) as Kind[]).map((kind) => (
              <button
                key={kind}
                type="button"
                onClick={() => setShow((was) => ({ ...was, [kind]: !was[kind] }))}
                aria-pressed={show[kind]}
                style={{
                  minHeight: "44px",
                  padding: "8px 18px",
                  borderRadius: "40px",
                  border: "2px solid var(--ink)",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "clamp(18px, 1.45vw, 21px)",
                  fontWeight: 600,
                  background: show[kind] ? "var(--ink)" : "transparent",
                  color: show[kind] ? "var(--paper)" : "var(--ink)",
                  transition: "background .2s, color .2s",
                }}
              >
                <Icon name={kinds[kind]} size={20} />
                {kind}
              </button>
            ))}
          </div>
          <p style={{ display: "flex", flexWrap: "wrap", gap: "8px 28px", margin: "24px 0 0", fontWeight: 600 }}>
            <a
              href="https://github.com/Debopriyo2002/Roomies"
              {...newTab}
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "8px 0" }}
            >
              <Icon name="code" size={22} />
              Roomies code on GitHub
            </a>
            <span style={{ padding: "8px 0", fontWeight: 400 }}>JavaScript, Node.js, Firebase, Bootstrap</span>
          </p>
        </div>
      </div>
    </section>
  );
}
