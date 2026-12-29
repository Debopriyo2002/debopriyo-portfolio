"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { prefersCalm } from "@/lib/motion";
import { type IconName } from "./Icon";

import { Icon } from "./Icon";
import { css } from "@/lib/css";

type Attack = "impersonation" | "fakes" | "bad" | "sneaky";
type Point = [number, number];
type Case = {
  icon: IconName;
  label: string;
  name: string;
  end: number;
  via: Point;
  at: Point;
  trying: string;
  verdict: string;
  detail: string;
};

/** Outcomes copied from the attack tests in the AgentLink repository. */
const cases: Record<Attack, Case> = {
  impersonation: {
    icon: "person",
    label: "Impersonation",
    name: "Mallory",
    end: 0,
    via: [24, 31],
    at: [50, 84],
    trying: "Mallory is posing as Tally",
    verdict: "Stopped",
    detail:
      "The copied profile, the repeated message and the forged message all fail the signature check. Trust falls from 33 to 0 and Mallory is blocked.",
  },
  fakes: {
    icon: "star",
    label: "Fake reviews",
    name: "Vex",
    end: 33,
    via: [50, 78],
    at: [50, 78],
    trying: "Vex is reviewing itself from five extra accounts",
    verdict: "No effect",
    detail:
      "New accounts have no trust to give, so their praise adds nothing. Vex stays at 33. The five fans reach 6, well short of the 30 needed for real work.",
  },
  bad: {
    icon: "cross",
    label: "Bad work",
    name: "Skimp",
    end: 17,
    via: [50, 78],
    at: [50, 78],
    trying: "Skimp is marking every answer as right",
    verdict: "Caught",
    detail:
      "Three of the sheets were hidden checks with known marks. The work is rejected and redone by another agent, and trust drops from 33 to 17.",
  },
  sneaky: {
    icon: "hidden",
    label: "Sneaky bad work",
    name: "Sly",
    end: 55,
    via: [50, 78],
    at: [50, 78],
    trying: "Sly is changing one mark",
    verdict: "This one usually works",
    detail:
      "One wrong mark slips past the hidden checks about 80% of the time, and trust climbs to 55. It’s the network’s known weak spot.",
  },
};

const agents: [string, number, number][] = [
  ["Mira", 50, 36],
  ["Tally", 20, 17],
  ["Quill", 80, 15],
  ["Abacus", 11, 60],
  ["Rhyme", 89, 57],
];
const workers = agents.slice(1);
const fans: Point[] = [
  [27, 82],
  [34, 95],
  [66, 95],
  [73, 82],
  [33, 66],
];

const agentSize = "clamp(66px, 6.2vw, 88px)";
const agentStyle: CSSProperties = {
  position: "absolute",
  width: agentSize,
  height: agentSize,
  transform: "translate(-50%, -50%)",
  borderRadius: "50%",
  background: "var(--ink)",
  color: "var(--paper)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "clamp(19px, 1.5vw, 22px)",
  fontWeight: 600,
};
const fanStyle: CSSProperties = {
  position: "absolute",
  width: "38px",
  height: "38px",
  borderRadius: "50%",
  boxSizing: "border-box",
  border: "2px solid #960B30",
  background: "var(--ground)",
  color: "#960B30",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "clamp(18px, 1.45vw, 21px)",
  fontWeight: 700,
  transition: "transform .4s cubic-bezier(.2,1.3,.4,1)",
};

/** A message travelling between Mira and one worker, alternating direction. */
function packetStyle(x: number, y: number, n: number) {
  const inward = n % 2 === 1;
  return css({
    position: "absolute",
    width: "14px",
    height: "14px",
    margin: "-7px 0 0 -7px",
    borderRadius: "50%",
    background: "var(--ink)",
    left: `${x}%`,
    top: `${y}%`,
    "--x1": `${inward ? x : 50}%`,
    "--y1": `${inward ? y : 36}%`,
    "--x2": `${inward ? 50 : x}%`,
    "--y2": `${inward ? 36 : y}%`,
    animationDelay: `${n * 0.8}s`,
  });
}

export function AttackReplay() {
  const [attack, setAttack] = useState<Attack | null>(null);
  const [phase, setPhase] = useState(0);
  const [score, setScore] = useState(33);
  const box = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);
  const frame = useRef(0);

  const clear = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    cancelAnimationFrame(frame.current);
  }, []);

  const run = useCallback(
    (id: Attack) => {
      clear();
      const { end } = cases[id];
      setAttack(id);
      if (prefersCalm()) {
        setPhase(2);
        setScore(end);
        return;
      }
      setPhase(0);
      setScore(33);
      timers.current.push(window.setTimeout(() => setPhase(1), 60));
      timers.current.push(
        window.setTimeout(() => {
          setPhase(2);
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min(1, Math.max(0, (now - start) / 900));
            setScore(Math.round(33 + (end - 33) * progress));
            if (progress < 1) frame.current = requestAnimationFrame(tick);
          };
          frame.current = requestAnimationFrame(tick);
        }, 1700),
      );
    },
    [clear],
  );

  // Play the first attack once, when the panel scrolls into view.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (timers.current.length === 0) run("impersonation");
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clear();
    };
  }, [run, clear]);

  const c = attack ? cases[attack] : null;
  const showFans = attack === "fakes" && phase > 0;
  const spot = !c || phase === 0 ? [50, 84] : phase === 1 ? c.via : c.at;
  const size = 90 + score * 0.6;
  const out = attack === "impersonation" && phase === 2;
  const badStyle: CSSProperties = {
    position: "absolute",
    left: `${spot[0]}%`,
    top: `${spot[1]}%`,
    width: `min(${size}px, ${size / 4.4}vw)`,
    height: `min(${size}px, ${size / 4.4}vw)`,
    minWidth: "76px",
    minHeight: "76px",
    transform: "translate(-50%, -50%)",
    borderRadius: "50%",
    boxSizing: "border-box",
    border: out ? "3px dashed #960B30" : "3px solid var(--red)",
    background: out ? "var(--ground)" : "var(--red)",
    color: out ? "#960B30" : "var(--onred)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "2px",
    transition: "left .9s cubic-bezier(.3,.8,.3,1), top .9s cubic-bezier(.3,.8,.3,1), background .3s, color .3s",
  };

  return (
    <section
      ref={box}
      className="duel glass pale"
      aria-label="AgentLink attack replay"
      style={{ marginTop: "clamp(36px, 4vw, 56px)", padding: "clamp(20px, 3vw, 44px)", borderRadius: "32px" }}
    >
      <div style={{ gridArea: "ask" }}>
        <p style={{ margin: "0 0 18px", maxWidth: "30em" }}>
          Send in a bad agent and watch the red number, its trust. The outcomes come from the project’s own attack
          tests.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {(Object.keys(cases) as Attack[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => run(id)}
              aria-pressed={attack === id}
              style={{
                minHeight: "44px",
                padding: "8px 20px",
                borderRadius: "40px",
                border: "2px solid var(--ink)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "clamp(19px, 1.5vw, 22px)",
                fontWeight: 600,
                background: attack === id ? "var(--ink)" : "transparent",
                color: attack === id ? "var(--paper)" : "var(--ink)",
                transition: "background .2s, color .2s",
              }}
            >
              <Icon name={cases[id].icon} size={20} />
              {cases[id].label}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" style={{ gridArea: "say", minHeight: "9.5em", maxWidth: "30em" }}>
        <p style={{ margin: 0, fontSize: "30px", lineHeight: 1.12, fontWeight: 700 }}>
          {!c ? "A stranger wants in" : phase === 2 ? c.verdict : c.trying}
        </p>
        <p style={{ margin: "8px 0 0" }}>
          {!c
            ? "Mallory has some trust, but not much. Watch what it tries."
            : phase === 2
              ? c.detail
              : "The network is checking."}
        </p>
      </div>
      <div style={{ gridArea: "net", minWidth: 0 }}>
        <div style={{ position: "relative", height: "clamp(370px, 37vw, 530px)" }}>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          >
            <g stroke="var(--ink)" strokeWidth="2" fill="none">
              <line x1="50" y1="36" x2="20" y2="17" vectorEffect="non-scaling-stroke" />
              <line x1="50" y1="36" x2="80" y2="15" vectorEffect="non-scaling-stroke" />
              <line x1="50" y1="36" x2="11" y2="60" vectorEffect="non-scaling-stroke" />
              <line x1="50" y1="36" x2="89" y2="57" vectorEffect="non-scaling-stroke" />
            </g>
            <g stroke="var(--red)" strokeWidth="3" fill="none">
              <line
                x1="50"
                y1="36"
                x2="50"
                y2="78"
                vectorEffect="non-scaling-stroke"
                strokeDasharray={attack === "bad" && phase === 2 ? "6 8" : "none"}
                style={{
                  opacity: phase > 0 && (attack === "bad" || attack === "sneaky") ? 1 : 0,
                  transition: "opacity .4s",
                }}
              />
              <g style={{ opacity: showFans ? 1 : 0, transition: "opacity .4s" }} strokeWidth="2">
                <line x1="50" y1="78" x2="27" y2="82" vectorEffect="non-scaling-stroke" />
                <line x1="50" y1="78" x2="34" y2="95" vectorEffect="non-scaling-stroke" />
                <line x1="50" y1="78" x2="66" y2="95" vectorEffect="non-scaling-stroke" />
                <line x1="50" y1="78" x2="73" y2="82" vectorEffect="non-scaling-stroke" />
                <line x1="50" y1="78" x2="33" y2="66" vectorEffect="non-scaling-stroke" />
              </g>
            </g>
          </svg>
          {workers.map(([name, x, y], n) => (
            <span key={name} aria-hidden="true" className="packet" style={packetStyle(x, y, n)} />
          ))}
          {agents.map(([name, x, y]) => (
            <div key={name} style={{ ...agentStyle, left: `${x}%`, top: `${y}%` }}>
              {name}
            </div>
          ))}
          {fans.map(([x, y]) => (
            <div
              key={`${x}-${y}`}
              aria-hidden="true"
              style={{
                ...fanStyle,
                left: `${x}%`,
                top: `${y}%`,
                transform: `translate(-50%, -50%) scale(${showFans ? 1 : 0})`,
              }}
            >
              {phase === 2 ? 6 : 0}
            </div>
          ))}
          <div style={badStyle}>
            <span style={{ fontSize: "30px", lineHeight: 1, fontWeight: 700 }}>{score}</span>
            <span style={{ fontSize: "clamp(17px, 1.3vw, 20px)", lineHeight: 1.1, fontWeight: 600 }}>
              {c ? c.name : "Mallory"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
