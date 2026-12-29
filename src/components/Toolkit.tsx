"use client";

import { useState } from "react";
import { logos } from "@/lib/logos";
import { projects, tools, whereUsed } from "@/lib/tools";

import { Icon } from "./Icon";
import { css } from "@/lib/css";
import Image from "next/image";

function toolStyle(n: number, on: boolean, lit: boolean) {
  return css({
    "--d": (n % 7) * 0.5,
    minHeight: "104px",
    padding: "12px 4px 10px",
    borderRadius: "16px",
    border: `1.5px solid ${lit ? "var(--ink)" : "var(--line)"}`,
    background: lit ? "var(--lit)" : "var(--paper)",
    color: "var(--ink)",
    boxShadow: on ? "0 5px 0 -1px var(--edge), 0 6px 0 0 var(--line)" : "none",
    transform: on ? "none" : "translateY(5px) scale(.93)",
    opacity: on ? 1 : 0.38,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "8px",
    fontSize: "clamp(17px, 1.25vw, 20px)",
    lineHeight: 1.15,
    fontWeight: 600,
  });
}

export function Toolkit() {
  const [project, setProject] = useState("Everything");
  const [tip, setTip] = useState("");

  return (
    <div className="slab" style={{ padding: "clamp(20px, 2.4vw, 36px)", minWidth: 0 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "14px 20px",
        }}
      >
        <h3 style={{ margin: 0, fontSize: "clamp(26px, 2.4vw, 36px)", lineHeight: 1.1, fontWeight: 700 }}>
          What I work with
        </h3>
        <div
          role="group"
          aria-label="Show what each project used"
          style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
        >
          {["Everything", ...Object.keys(projects)].map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => setProject(label)}
              aria-pressed={project === label}
              style={{
                minHeight: "44px",
                padding: "8px 16px",
                borderRadius: "40px",
                border: "2px solid var(--ink)",
                fontSize: "clamp(18px, 1.45vw, 21px)",
                fontWeight: 600,
                background: project === label ? "var(--ink)" : "transparent",
                color: project === label ? "var(--paper)" : "var(--ink)",
                transition: "background .2s, color .2s",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="tools">
        {tools.map((tool, n) => {
          const picked = projects[project];
          const on = !picked || picked.includes(tool);
          const lit = Boolean(picked) && on;
          const tell = () => setTip(tool);
          return (
            <button
              key={tool}
              className="tool casc"
              type="button"
              aria-pressed={lit}
              onMouseEnter={tell}
              onFocus={tell}
              onClick={tell}
              style={toolStyle(n, on, lit)}
            >
              {logos[tool] ? (
                <Image
                  src={logos[tool]}
                  alt=""
                  width={38}
                  height={38}
                  style={{ width: "38px", height: "38px", objectFit: "contain" }}
                />
              ) : (
                <Icon name="chart" size={36} />
              )}
              <span>{tool}</span>
            </button>
          );
        })}
      </div>
      <p role="status" style={{ margin: "20px 0 0", minHeight: "1.45em", fontWeight: 600 }}>
        {tip ? whereUsed(tip) : "Pick a tool to see where I used it."}
      </p>
    </div>
  );
}
