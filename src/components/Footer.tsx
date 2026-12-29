import { emailLink, newTab, site } from "@/lib/site";

import { Icon } from "./Icon";
import { Orb } from "./Orb";
import { SocialIcon, type SocialName } from "./SocialIcon";

const links: { label: string; href: string; icon: SocialName }[] = [
  { label: "LinkedIn", href: site.linkedin, icon: "linkedin" },
  { label: "Instagram", href: site.instagram, icon: "instagram" },
  { label: "GitHub", href: site.github, icon: "github" },
  { label: "X", href: site.x, icon: "x" },
];

const round = {
  width: "clamp(54px, 6vw, 84px)",
  height: "clamp(54px, 6vw, 84px)",
  boxSizing: "border-box",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#ffffff",
} as const;

export function Footer() {
  return (
    <footer
      className="dark"
      style={{
        position: "relative",
        isolation: "isolate",
        overflow: "clip",
        background: "#081A14",
        color: "#ffffff",
        padding: "clamp(56px, 6vw, 92px) clamp(20px, 4vw, 56px) 28px",
      }}
    >
      <div aria-hidden="true" style={{ position: "absolute", zIndex: -1, inset: 0 }}>
        <Orb x="50%" y="-10%" size="min(460px, 90vw)" color="var(--ground)" opacity={0.36} />
        <Orb x="74%" y="10%" size="min(420px, 90vw)" color="#960B30" opacity={0.7} reverse />
        <Orb x="8%" y="30%" size="min(380px, 80vw)" color="#8CCBA6" opacity={0.22} reverse />
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "28px 56px",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <h2
          className="pen"
          style={{
            margin: 0,
            fontFamily: "var(--font-script), cursive",
            fontSize: "clamp(58px, 6vw, 90px)",
            lineHeight: 0.9,
            fontWeight: 700,
            wordSpacing: ".16em",
            padding: ".08em 0",
          }}
        >
          Connect Me Here
        </h2>
        <ul
          style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "flex",
            flexWrap: "wrap",
            gap: "clamp(12px, 1.4vw, 20px)",
          }}
        >
          {links.map((link) => (
            <li key={link.label}>
              <a
                className="glass hi"
                href={link.href}
                aria-label={link.label}
                {...newTab}
                rel="me noopener"
                style={round}
              >
                <SocialIcon name={link.icon} />
              </a>
            </li>
          ))}
          <li>
            <a className="glass hi" {...emailLink} aria-label="Email" style={round}>
              <Icon name="mail" size={34} />
            </a>
          </li>
        </ul>
      </div>
      <p
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "6px 32px",
          margin: "clamp(48px, 5vw, 80px) 0 0",
          paddingTop: "22px",
          borderTop: "1px solid rgba(255, 255, 255, .28)",
          fontSize: "clamp(19px, 1.5vw, 22px)",
        }}
      >
        <span>© {new Date().getFullYear()} Debopriyo Paul Chowdhury</span>
        <span>Built with love and passion by Debopriyo</span>
      </p>
    </footer>
  );
}
