import anytime from "@/assets/anytime-packers.webp";
import stateCargo from "@/assets/state-cargo.webp";

import { newTab } from "@/lib/site";
import { Icon } from "./Icon";
import { Orb } from "./Orb";
import { css } from "@/lib/css";
import Image from "next/image";

const clients = [
  {
    name: "Anytime Packers and Movers",
    kind: "Moving company in Gurgaon",
    domain: "anytimepackersmovers.com",
    url: "https://anytimepackersmovers.com/home-shifting-in-gurgaon",
    image: anytime,
    alt: "Home page of the Anytime Packers and Movers website, headed Best Packers Movers in Gurgaon",
    text: "Pages for each moving service and city, a branch finder, and a form to ask for a quote.",
  },
  {
    name: "State Cargo Packers and Movers",
    kind: "Moving company in Delhi",
    domain: "statecargo.com",
    url: "https://statecargo.com/",
    image: stateCargo,
    alt: "Home page of the State Cargo Packers and Movers website, with a free quote form",
    text: "A quote form on the home page, service and branch pages, and one-tap WhatsApp contact.",
  },
];

export function ClientProjects() {
  return (
    <section
      id="clients"
      aria-labelledby="h-clients"
      style={{
        position: "relative",
        isolation: "isolate",
        overflow: "clip",
        background: "var(--moss)",
        padding: "clamp(64px, 8vw, 120px) clamp(20px, 4vw, 56px)",
      }}
    >
      <div className="lt" aria-hidden="true" style={{ position: "absolute", zIndex: -1, inset: 0 }}>
        <Orb x="-8%" y="10%" size="min(600px, 110vw)" color="var(--glow)" opacity={0.65} />
        <Orb x="64%" y="40%" size="min(580px, 110vw)" color="#8CCBA6" opacity={0.7} reverse />
      </div>
      <h2
        id="h-clients"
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
        Client Projects
      </h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px clamp(32px, 5vw, 88px)",
          marginTop: "clamp(22px, 2.4vw, 36px)",
        }}
      >
        <p className="big" style={{ flex: "1 1 320px", margin: 0 }}>
          <strong style={{ fontWeight: 700 }}>Intern at Groveus Informatics Pvt Ltd</strong>
          <br />
          <time dateTime="2024-01">January 2024</time> to <time dateTime="2024-04">April 2024</time>
        </p>
        <p className="big" style={{ flex: "1.3 1 340px", margin: 0, maxWidth: "27em" }}>
          I developed the websites and databases for these two moving companies, and did all of their SEO.
        </p>
      </div>
      <div className="cases">
        {clients.map((client, n) => (
          <article key={client.name} className="post case casc" style={css({ "--d": n })}>
            <div className="thumb">
              <p>{client.domain}</p>
              <div>
                <Image src={client.image} alt={client.alt} sizes="(max-width: 820px) 88vw, 44vw" />
              </div>
            </div>
            <h3
              style={{
                margin: "26px 0 0",
                fontSize: "clamp(30px, 3vw, 46px)",
                lineHeight: 1.05,
                fontWeight: 700,
                letterSpacing: "-.025em",
              }}
            >
              <a href={client.url} {...newTab}>
                {client.name}
              </a>
            </h3>
            <p style={{ margin: "8px 0 0", fontWeight: 600 }}>{client.kind}</p>
            <p style={{ margin: "12px 0 0", maxWidth: "30em", color: "var(--muted)" }}>{client.text}</p>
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
              <li className="tag" style={css({ "--d": 0 })}>
                <Icon name="laptop" size={22} />
                Website
              </li>
              <li className="tag" style={css({ "--d": 1 })}>
                <Icon name="database" size={22} />
                Database
              </li>
              <li className="tag" style={css({ "--d": 2 })}>
                <Icon name="search" size={22} />
                SEO
              </li>
            </ul>
            <span
              className="more"
              aria-hidden="true"
              style={{
                marginTop: "auto",
                padding: "24px 0 6px",
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                fontWeight: 600,
              }}
            >
              Visit the website
              <Icon name="arrow" size={24} />
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
