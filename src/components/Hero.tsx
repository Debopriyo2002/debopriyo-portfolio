import portrait from "@/assets/debopriyo.webp";
import { emailLink, resumePath } from "@/lib/site";
import { RollText } from "./RollText";

import { Icon } from "./Icon";
import { Orb } from "./Orb";
import { css } from "@/lib/css";
import Image from "next/image";

export function Hero() {
  return (
    <header
      id="top-hero"
      className="hero dark"
      style={{ position: "relative", isolation: "isolate", overflow: "clip", background: "#081A14", color: "#ffffff" }}
    >
      <div
        className="lamp"
        aria-hidden="true"
        style={{
          position: "absolute",
          zIndex: -2,
          inset: 0,
          background: "radial-gradient(46% 62% at 76% 38%, #3B6A59 0%, #1B4132 42%, rgba(8, 26, 20, 0) 100%)",
        }}
      >
        <Orb x="2%" y="34%" size="min(420px, 70vw)" color="var(--ground)" opacity={0.42} />
        <Orb x="26%" y="-14%" size="min(380px, 60vw)" color="#8CCBA6" opacity={0.3} reverse />
        <Orb x="36%" y="62%" size="min(420px, 70vw)" color="#960B30" opacity={0.6} reverse />
      </div>
      <Image
        className="shot"
        src={portrait}
        preload
        fetchPriority="high"
        sizes="(max-width: 820px) 114vw, 47vw"
        alt="Debopriyo Paul Chowdhury, full stack developer in Bangalore, in a navy suit and glasses, adjusting his tie"
        style={{
          zIndex: -1,
          height: "auto",
          display: "block",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 24%), linear-gradient(to top, transparent 0%, #000 34%)",
          WebkitMaskComposite: "source-in",
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 24%), linear-gradient(to top, transparent 0%, #000 34%)",
          maskComposite: "intersect",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          zIndex: -1,
          left: 0,
          right: 0,
          bottom: 0,
          height: "62%",
          background:
            "linear-gradient(to top, rgba(8, 26, 20, .88), rgba(8, 26, 20, .7) 46%, rgba(8, 26, 20, .2) 64%, rgba(8, 26, 20, 0))",
        }}
      />
      <div
        className="stage"
        style={{ padding: "clamp(96px, 8.6vw, 136px) clamp(20px, 4vw, 56px) clamp(32px, 3vw, 48px)", gap: "28px" }}
      >
        <h1
          className="name"
          style={{
            gridArea: "name",
            margin: 0,
            fontSize: "clamp(50px, 9.8vw, 164px)",
            lineHeight: 0.88,
            fontWeight: 700,
            fontStretch: "125%",
            letterSpacing: "-.045em",
            textShadow: "0 2px 40px rgba(8, 26, 20, .55)",
          }}
        >
          <span className="nm" style={css({ "--n": 0 })}>
            Debopriyo
          </span>{" "}
          <span className="nm" style={css({ "--n": 1 })}>
            Paul
          </span>{" "}
          <span className="nm" style={css({ "--n": 2 })}>
            Chowdhury
          </span>{" "}
          <span
            className="in"
            style={{
              display: "block",
              marginTop: ".55em",
              textWrap: "balance",
              fontSize: "clamp(25px, 3vw, 46px)",
              lineHeight: 1.1,
              fontWeight: 600,
              fontStretch: "100%",
              letterSpacing: "-.02em",
              animationDelay: ".75s",
            }}
          >
            Full stack developer in Bangalore, India
          </span>
        </h1>
        <div style={{ gridArea: "info", maxWidth: "740px" }}>
          <p
            className="in"
            style={{
              margin: 0,
              maxWidth: "15em",
              fontSize: "clamp(30px, 3vw, 46px)",
              lineHeight: 1.08,
              fontWeight: 600,
              letterSpacing: "-.02em",
              animationDelay: ".5s",
            }}
          >
            I take ideas from first sketch to working software.
          </p>
          <p
            className="in"
            style={{
              margin: "18px 0 0",
              maxWidth: "27em",
              fontSize: "clamp(22px, 1.8vw, 27px)",
              animationDelay: ".6s",
            }}
          >
            I build web apps with React, Next.js, Node.js and Python, and I’m now learning machine learning.
          </p>
          <div
            className="in acts"
            style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "26px", animationDelay: ".7s" }}
          >
            <a
              className="roll"
              {...emailLink}
              aria-label="Email me"
              style={{
                padding: "14px 28px",
                borderRadius: "40px",
                background: "var(--ground)",
                color: "#0E3326",
                fontWeight: 600,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <Icon name="mail" size={22} />
              <RollText text="Email me" />
            </a>
            <a
              className="glass"
              href="#work"
              style={{
                padding: "14px 26px",
                borderRadius: "40px",
                color: "#ffffff",
                fontWeight: 600,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <Icon name="down" size={22} />
              See my work
            </a>
            <a
              className="glass cv"
              href={resumePath}
              download
              style={{
                padding: "14px 26px",
                borderRadius: "40px",
                color: "#ffffff",
                fontWeight: 600,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <Icon name="download" size={22} />
              Download resume
            </a>
          </div>
          <ul
            style={{
              listStyle: "none",
              margin: "30px 0 0",
              padding: 0,
              display: "flex",
              flexWrap: "wrap",
              gap: "14px",
            }}
          >
            <li className="in" style={{ flex: "1 1 170px", animationDelay: "0.8s" }}>
              <div
                className="glass bob"
                style={{
                  animationDelay: "-2.4s",
                  padding: "16px 18px",
                  borderRadius: "20px",
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                }}
              >
                <span style={{ color: "var(--ground)", display: "flex", paddingTop: "2px" }}>
                  <Icon name="people" size={24} />
                </span>
                <span style={{ fontSize: "clamp(19px, 1.5vw, 22px)", lineHeight: 1.25 }}>
                  <strong style={{ fontWeight: 700 }}>Open to collab</strong>
                  <br />
                  New projects
                </span>
              </div>
            </li>
            <li className="in" style={{ flex: "1 1 170px", animationDelay: "0.95s" }}>
              <div
                className="glass bob"
                style={{
                  animationDelay: "-2.8s",
                  padding: "16px 18px",
                  borderRadius: "20px",
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                }}
              >
                <span style={{ color: "var(--ground)", display: "flex", paddingTop: "2px" }}>
                  <Icon name="cap" size={24} />
                </span>
                <span style={{ fontSize: "clamp(19px, 1.5vw, 22px)", lineHeight: 1.25 }}>
                  <strong style={{ fontWeight: 700 }}>MCA student</strong>
                  <br />
                  PES University
                </span>
              </div>
            </li>
            <li className="in" style={{ flex: "1 1 170px", animationDelay: "1.1s" }}>
              <div
                className="glass bob"
                style={{
                  animationDelay: "-3.3s",
                  padding: "16px 18px",
                  borderRadius: "20px",
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                }}
              >
                <span style={{ color: "var(--ground)", display: "flex", paddingTop: "2px" }}>
                  <Icon name="pin" size={24} />
                </span>
                <span style={{ fontSize: "clamp(19px, 1.5vw, 22px)", lineHeight: 1.25 }}>
                  <strong style={{ fontWeight: 700 }}>Bangalore</strong>
                  <br />
                  India
                </span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
