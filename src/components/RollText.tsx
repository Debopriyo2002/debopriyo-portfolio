/** Text whose letters roll up one by one on hover. The parent link needs className="roll" and an aria-label. */
export function RollText({ text }: { text: string }) {
  return (
    <span style={{ display: "flex", height: "1.5em", lineHeight: 1.5, overflow: "hidden" }}>
      {[...text].map((letter, n) => (
        <span key={n} className="l" style={{ transitionDelay: `${n * 25}ms` }}>
          {letter}
        </span>
      ))}
    </span>
  );
}
