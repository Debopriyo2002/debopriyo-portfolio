"use client";

import { useState, type CSSProperties } from "react";

import { newTab } from "@/lib/site";
import { Icon } from "./Icon";
import { Orb } from "./Orb";

const levels: [string, number][] = [
  ["User", 10],
  ["Power user", 25],
  ["Service account", 35],
  ["Admin", 45],
];
const systemNames = ["Email", "VPN", "Salesforce", "Okta", "SIEM", "AWS", "Admin", "Prod DB"];

/** Rounded so the server and the browser write exactly the same markup. */
const round = (value: number) => Math.round(value * 100) / 100;

const spokePositions = systemNames.map((name, n) => {
  const angle = ((n * 135 - 67.5) * Math.PI) / 180;
  return { name, x: round(50 + 39 * Math.cos(angle)), y: round(50 + 42 * Math.sin(angle)) };
});

const spokeStyle: CSSProperties = {
  position: "absolute",
  transform: "translate(-50%, -50%)",
  padding: "6px 14px",
  borderRadius: "40px",
  fontSize: "clamp(18px, 1.45vw, 21px)",
  fontWeight: 600,
  whiteSpace: "nowrap",
  transition: "background .3s, color .3s, border-color .3s",
};
const coreSize = "max(clamp(110px, 33vw, 160px), min(15vw, 210px))";

export function Argus() {
  const [privilege, setPrivilege] = useState(45);
  const [systems, setSystems] = useState(6);
  const [idle, setIdle] = useState(20);

  // The same thresholds as risk_engine.py in the Argus repository.
  const reach = systems >= 7 ? 40 : systems >= 5 ? 30 : systems >= 3 ? 20 : 10;
  const unused = idle > 45 ? 40 : idle > 30 ? 25 : idle > 15 ? 10 : 0;
  const risk = privilege + reach + unused;
  const band = risk >= 100 ? "Critical" : risk >= 70 ? "High risk" : "Lower risk";
  const spokes = spokePositions.map((spoke, n) => ({ ...spoke, on: n < systems }));
  const coreStyle: CSSProperties = {
    position: "absolute",
    left: "50%",
    top: "50%",
    width: coreSize,
    height: coreSize,
    transform: "translate(-50%, -50%)",
    borderRadius: "50%",
    background: risk >= 100 ? "#960B30" : "#fff",
    color: risk >= 100 ? "#fff" : "#0E3326",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    transition: "background .3s, color .3s",
  };

  return (
    <section
      id="argus"
      aria-labelledby="h-argus"
      className="dark"
      style={{
        position: "relative",
        isolation: "isolate",
        overflow: "clip",
        background: "#0E3326",
        color: "#ffffff",
        padding: "clamp(64px, 8vw, 120px) clamp(20px, 4vw, 56px)",
      }}
    >
      <div aria-hidden="true" style={{ position: "absolute", zIndex: -1, inset: 0 }}>
        <Orb x="-4%" y="44%" size="min(480px, 90vw)" color="#8CCBA6" opacity={0.2} />
        <Orb x="24%" y="20%" size="min(380px, 80vw)" color="#960B30" opacity={0.7} reverse />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "48px 64px", alignItems: "center" }}>
        <div style={{ flex: "1 1 340px", minWidth: 0 }}>
          <h3
            id="h-argus"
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
            Argus <span className="sub">Identity risk scoring dashboard</span>
          </h3>
          <p style={{ margin: "20px 0 0", maxWidth: "30em" }}>
            Finds the accounts a company should worry about first. On the 300 sample accounts it ships with, it marks 17
            critical and 59 high risk.
          </p>
          <p style={{ margin: "12px 0 0", maxWidth: "30em" }}>
            Set up an account below. The score uses the same rules as the project.
          </p>

          <div
            className="glass"
            style={{
              marginTop: "28px",
              maxWidth: "560px",
              boxSizing: "border-box",
              padding: "clamp(20px, 2vw, 28px)",
              display: "grid",
              gap: "22px",
            }}
          >
            <div>
              <p
                id="priv"
                style={{ margin: "0 0 10px", display: "flex", justifyContent: "space-between", fontWeight: 600 }}
              >
                <span>Privilege</span>
                <span style={{ color: "#F5B8CE" }}>+{privilege}</span>
              </p>
              <div role="group" aria-labelledby="priv" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {levels.map(([label, points]) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setPrivilege(points)}
                    aria-pressed={privilege === points}
                    style={{
                      minHeight: "44px",
                      padding: "8px 18px",
                      borderRadius: "40px",
                      border: "2px solid #F5B8CE",
                      fontSize: "clamp(18px, 1.45vw, 21px)",
                      fontWeight: 600,
                      background: privilege === points ? "#F5B8CE" : "transparent",
                      color: privilege === points ? "#0E3326" : "#ffffff",
                      transition: "background .2s, color .2s",
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="sys" style={{ display: "flex", justifyContent: "space-between", fontWeight: 600 }}>
                <span>Can reach {systems} systems</span>
                <span>+{reach}</span>
              </label>
              <input
                id="sys"
                type="range"
                min="1"
                max="8"
                step="1"
                value={systems}
                onChange={(e) => setSystems(Number(e.target.value))}
              />
            </div>
            <div>
              <label htmlFor="idle" style={{ display: "flex", justifyContent: "space-between", fontWeight: 600 }}>
                <span>Unused for {idle} days</span>
                <span style={{ color: "#C9F0D8" }}>+{unused}</span>
              </label>
              <input
                id="idle"
                type="range"
                min="0"
                max="60"
                step="1"
                value={idle}
                onChange={(e) => setIdle(Number(e.target.value))}
              />
            </div>
          </div>
          <p style={{ display: "flex", flexWrap: "wrap", gap: "8px 28px", margin: "24px 0 0", fontWeight: 600 }}>
            <a
              href="https://github.com/Debopriyo2002/Project-Argus"
              {...newTab}
              style={{ color: "#F5B8CE", display: "inline-flex", alignItems: "center", gap: "8px", padding: "8px 0" }}
            >
              <Icon name="code" size={22} />
              Argus code on GitHub
            </a>
            <span style={{ padding: "8px 0", fontWeight: 400 }}>React, Flask, pandas, NetworkX</span>
          </p>
        </div>

        <div style={{ flex: "1.35 1 340px", minWidth: 0 }}>
          <div
            role="img"
            aria-label={`Risk score ${risk}, ${band}, reaching ${systems} systems`}
            style={{ position: "relative", height: "clamp(400px, 38vw, 540px)" }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            >
              {spokes.map(({ name, x, y, on }) => (
                <line
                  key={name}
                  x1="50"
                  y1="50"
                  x2={x}
                  y2={y}
                  stroke="#F5B8CE"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                  style={{ opacity: on ? 1 : 0, transition: "opacity .35s" }}
                />
              ))}
            </svg>
            {spokes.map(({ name, x, y, on }) => (
              <div
                key={name}
                style={{
                  ...spokeStyle,
                  left: `clamp(42px, ${x}%, calc(100% - 42px))`,
                  top: `${y}%`,
                  border: `2px solid ${on ? "#F5B8CE" : "#5C8473"}`,
                  background: on ? "#F5B8CE" : "#0E3326",
                  color: on ? "#0E3326" : "#A9C6B8",
                }}
              >
                {name}
              </div>
            ))}
            <div style={coreStyle}>
              <span
                style={{
                  fontSize: "max(clamp(42px, 14vw, 56px), min(6vw, 84px))",
                  lineHeight: 0.9,
                  fontWeight: 700,
                  fontStretch: "125%",
                  letterSpacing: "-.04em",
                }}
              >
                {risk}
              </span>
              <span style={{ fontSize: "clamp(20px, 1.6vw, 24px)", fontWeight: 600, lineHeight: 1.2 }}>{band}</span>
            </div>
          </div>
          <div
            style={{ position: "relative", marginTop: "28px", height: "28px", display: "flex", background: "#1D4A39" }}
          >
            <div
              style={{
                width: `${privilege / 1.25}%`,
                background: "#F5B8CE",
                transition: "width .4s cubic-bezier(.2,.8,.2,1)",
              }}
            />
            <div
              style={{
                width: `${reach / 1.25}%`,
                background: "#ffffff",
                transition: "width .4s cubic-bezier(.2,.8,.2,1)",
              }}
            />
            <div
              style={{
                width: `${unused / 1.25}%`,
                background: "#8CCBA6",
                transition: "width .4s cubic-bezier(.2,.8,.2,1)",
              }}
            />
          </div>
          <div style={{ position: "relative", height: "34px", fontSize: "clamp(18px, 1.45vw, 21px)" }}>
            <span
              style={{ position: "absolute", left: "56%", borderLeft: "2px solid #ffffff", padding: "6px 0 0 8px" }}
            >
              High
            </span>
            <span
              style={{
                position: "absolute",
                left: "80%",
                borderLeft: "2px solid #ffffff",
                padding: "6px 0 0 8px",
                whiteSpace: "nowrap",
              }}
            >
              Critical
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
