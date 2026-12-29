import { css } from "@/lib/css";

const story = "I started with client websites, moved into backend systems, and now I’m learning how machines learn.";

export function About() {
  return (
    <section id="about" style={{ padding: "clamp(72px, 9vw, 136px) clamp(20px, 4vw, 56px)" }}>
      <div>
        <div>
          <h2
            style={{
              margin: 0,
              maxWidth: "15.5em",
              textWrap: "balance",
              fontSize: "clamp(38px, 6vw, 92px)",
              lineHeight: 1.02,
              fontWeight: 700,
              letterSpacing: "-.025em",
            }}
          >
            {story.split(" ").map((word, n) => (
              <span key={n} className="word" style={css({ "--i": n })}>
                {word}{" "}
              </span>
            ))}
          </h2>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "24px clamp(32px, 5vw, 88px)",
              marginTop: "clamp(32px, 3.6vw, 56px)",
            }}
          >
            <p className="big" style={{ flex: "1 1 340px", margin: 0, maxWidth: "27em" }}>
              I’m Debopriyo, a full stack developer doing my{" "}
              <strong style={{ fontWeight: 700 }}>MCA at PES University, Bangalore</strong>. I’m also in the machine
              learning group of the GronIT club there.
            </p>
            <p className="big" style={{ flex: "1 1 340px", margin: 0, maxWidth: "27em" }}>
              Before that I finished my BCA at Christ (Deemed to be University), Delhi NCR, and built{" "}
              <a href="#clients">client websites</a> as an intern at Groveus Informatics. You can see{" "}
              <a href="#work">my projects</a> or <a href="#background">my full background</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
