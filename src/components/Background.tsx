import { Languages } from "./Languages";
import { Timeline } from "./Timeline";
import { Toolkit } from "./Toolkit";

import { Orb } from "./Orb";

export function Background() {
  return (
    <section
      id="background"
      aria-labelledby="h-background"
      style={{
        position: "relative",
        isolation: "isolate",
        overflow: "clip",
        background: "var(--mist)",
        padding: "clamp(64px, 8vw, 120px) clamp(14px, 4vw, 56px)",
      }}
    >
      <div className="lt" aria-hidden="true" style={{ position: "absolute", zIndex: -1, inset: 0 }}>
        <Orb x="-10%" y="4%" size="min(600px, 110vw)" color="#8CCBA6" opacity={0.55} />
        <Orb x="62%" y="30%" size="min(560px, 110vw)" color="#F5B8CE" opacity={0.55} reverse />
        <Orb x="4%" y="72%" size="min(520px, 110vw)" color="var(--glow)" opacity={0.9} reverse />
      </div>
      <h2
        id="h-background"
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
        Background <span className="sub">Education, work experience and skills</span>
      </h2>

      <Timeline />

      <div className="kit">
        <Toolkit />
        <Languages />
      </div>
    </section>
  );
}
