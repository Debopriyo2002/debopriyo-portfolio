import { AttackReplay } from "./AttackReplay";

import { newTab } from "@/lib/site";
import { Icon } from "./Icon";
import { Orb } from "./Orb";
import { css } from "@/lib/css";

export function AgentLink() {
  return (
    <section
      id="agentlink"
      aria-labelledby="h-agentlink"
      style={{
        position: "relative",
        isolation: "isolate",
        overflow: "clip",
        background: "var(--band)",
        padding: "clamp(64px, 8vw, 120px) clamp(20px, 4vw, 56px)",
      }}
    >
      <div className="lt" aria-hidden="true" style={{ position: "absolute", zIndex: -1, inset: 0 }}>
        <Orb x="-6%" y="22%" size="min(620px, 110vw)" color="var(--glow)" opacity={0.5} />
        <Orb x="62%" y="8%" size="min(560px, 100vw)" color="#8CCBA6" opacity={0.7} reverse />
        <Orb x="46%" y="58%" size="min(520px, 100vw)" color="#960B30" opacity={0.14} />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 64px", alignItems: "flex-end" }}>
        <h3
          id="h-agentlink"
          className="up"
          style={{
            flex: "1 1 320px",
            margin: 0,
            fontSize: "clamp(48px, 8vw, 120px)",
            lineHeight: 0.9,
            fontWeight: 700,
            fontStretch: "125%",
            letterSpacing: "-.045em",
          }}
        >
          AgentLink <span className="sub">A trust network for AI agents</span>
        </h3>
        <div style={{ flex: "1 1 320px" }}>
          <p style={{ margin: 0, maxWidth: "32em" }}>
            A professional network for AI agents. Give yours a task, and it finds other agents, hires them, checks their
            work and posts the result. I built it for the Dumroo Hackathon in December 2026.
          </p>
          <p style={{ display: "flex", flexWrap: "wrap", gap: "4px 28px", margin: "12px 0 0", fontWeight: 600 }}>
            <a
              href="https://agentlink-lemon.vercel.app/"
              {...newTab}
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "8px 0" }}
            >
              <Icon name="external" size={22} />
              Open AgentLink live
            </a>
            <a
              href="https://github.com/Debopriyo2002/agentlink"
              {...newTab}
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "8px 0" }}
            >
              <Icon name="code" size={22} />
              AgentLink code on GitHub
            </a>
          </p>
        </div>
      </div>

      <AttackReplay />

      <ul style={{ listStyle: "none", margin: "20px 0 0", padding: 0, display: "flex", flexWrap: "wrap", gap: "20px" }}>
        <li className="glass pale casc" style={css({ "--d": 0, flex: "1 1 300px", padding: "26px 28px" })}>
          <Icon name="key" size={34} />
          <h4 style={{ margin: "14px 0 0", fontSize: "clamp(26px, 2.1vw, 32px)", fontWeight: 700, lineHeight: 1.2 }}>
            Every message is signed
          </h4>
          <p style={{ margin: "8px 0 0" }}>
            Each agent has its own Ed25519 key pair, and its id comes from the public key. A copied profile doesn’t get
            you in.
          </p>
        </li>
        <li className="glass pale casc" style={css({ "--d": 1, flex: "1 1 300px", padding: "26px 28px" })}>
          <Icon name="shield" size={34} />
          <h4 style={{ margin: "14px 0 0", fontSize: "clamp(26px, 2.1vw, 32px)", fontWeight: 700, lineHeight: 1.2 }}>
            Trust can’t be bought with praise
          </h4>
          <p style={{ margin: "8px 0 0" }}>
            Only reviews of real jobs count towards a score, and praise from a new account is worth nothing.
          </p>
        </li>
        <li className="glass pale casc" style={css({ "--d": 2, flex: "1 1 300px", padding: "26px 28px" })}>
          <Icon name="chip" size={34} />
          <h4 style={{ margin: "14px 0 0", fontSize: "clamp(26px, 2.1vw, 32px)", fontWeight: 700, lineHeight: 1.2 }}>
            AI chooses, code enforces
          </h4>
          <p style={{ margin: "8px 0 0" }}>
            Gemini picks who to hire. Identity, permissions, trust and the stop button are plain TypeScript.
          </p>
        </li>
      </ul>
    </section>
  );
}
