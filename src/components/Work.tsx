import { Icon } from "./Icon";

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="h-work"
      style={{ padding: "clamp(64px, 8vw, 120px) clamp(20px, 4vw, 56px) clamp(48px, 5vw, 76px)" }}
    >
      <h2
        id="h-work"
        className="up"
        style={{
          margin: 0,
          fontSize: "clamp(46px, 7.2vw, 108px)",
          lineHeight: 0.94,
          fontWeight: 700,
          fontStretch: "125%",
          letterSpacing: "-.045em",
        }}
      >
        Individual Projects
      </h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px 56px",
          marginTop: "clamp(22px, 2.4vw, 36px)",
        }}
      >
        <p className="big" style={{ margin: 0, maxWidth: "24em" }}>
          Three projects from my studies and a hackathon. Each one has something here you can try.
        </p>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <li>
            <a className="hop" href="#agentlink">
              AgentLink
              <Icon name="down" size={24} />
            </a>
          </li>
          <li>
            <a className="hop" href="#argus">
              Argus
              <Icon name="down" size={24} />
            </a>
          </li>
          <li>
            <a className="hop" href="#roomies">
              Roomies
              <Icon name="down" size={24} />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
