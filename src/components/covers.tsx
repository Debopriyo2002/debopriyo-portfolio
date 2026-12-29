import type { ReactElement } from "react";

function CopiedAgent() {
  return (
    <svg
      role="img"
      aria-label="Two agents called Tally, one real and one a copy"
      viewBox="0 0 400 400"
      style={{ display: "block", width: "100%", height: "auto", background: "#C6DDB4" }}
    >
      <g className="cv-a">
        <circle cx="146" cy="170" r="104" fill="#0E3326" />
        <text x="118" y="176" textAnchor="middle" fontSize="36" fontWeight="700" fill="#ffffff">
          Tally
        </text>
      </g>
      <g className="cv-b">
        <circle cx="262" cy="246" r="104" fill="#F5B8CE" stroke="#960B30" strokeWidth="7" strokeDasharray="15 13" />
        <text x="272" y="258" textAnchor="middle" fontSize="36" fontWeight="700" fill="#960B30">
          Tally?
        </text>
      </g>
    </svg>
  );
}

function Praise() {
  return (
    <svg
      role="img"
      aria-label="Five new accounts praising one agent"
      viewBox="0 0 400 400"
      style={{ display: "block", width: "100%", height: "auto", background: "#F5B8CE" }}
    >
      <line x1="200" y1="190" x2="80" y2="86" stroke="#0E3326" strokeWidth="5" />
      <line x1="200" y1="190" x2="318" y2="78" stroke="#0E3326" strokeWidth="5" />
      <line x1="200" y1="190" x2="62" y2="262" stroke="#0E3326" strokeWidth="5" />
      <line x1="200" y1="190" x2="338" y2="268" stroke="#0E3326" strokeWidth="5" />
      <line x1="200" y1="190" x2="196" y2="344" stroke="#0E3326" strokeWidth="5" />
      <g className="cv-c" style={{ transformOrigin: "80px 86px" }}>
        <circle cx="80" cy="86" r="36" fill="#ffffff" stroke="#0E3326" strokeWidth="6" />
        <text x="80" y="97" textAnchor="middle" fontSize="30" fontWeight="700" fill="#0E3326">
          0
        </text>
      </g>
      <g className="cv-c" style={{ transformOrigin: "318px 78px" }}>
        <circle cx="318" cy="78" r="36" fill="#ffffff" stroke="#0E3326" strokeWidth="6" />
        <text x="318" y="89" textAnchor="middle" fontSize="30" fontWeight="700" fill="#0E3326">
          0
        </text>
      </g>
      <g className="cv-c" style={{ transformOrigin: "62px 262px" }}>
        <circle cx="62" cy="262" r="36" fill="#ffffff" stroke="#0E3326" strokeWidth="6" />
        <text x="62" y="273" textAnchor="middle" fontSize="30" fontWeight="700" fill="#0E3326">
          0
        </text>
      </g>
      <g className="cv-c" style={{ transformOrigin: "338px 268px" }}>
        <circle cx="338" cy="268" r="36" fill="#ffffff" stroke="#0E3326" strokeWidth="6" />
        <text x="338" y="279" textAnchor="middle" fontSize="30" fontWeight="700" fill="#0E3326">
          0
        </text>
      </g>
      <g className="cv-c" style={{ transformOrigin: "196px 344px" }}>
        <circle cx="196" cy="344" r="36" fill="#ffffff" stroke="#0E3326" strokeWidth="6" />
        <text x="196" y="355" textAnchor="middle" fontSize="30" fontWeight="700" fill="#0E3326">
          0
        </text>
      </g>
      <circle cx="200" cy="190" r="80" fill="#960B30" />
      <text x="200" y="208" textAnchor="middle" fontSize="54" fontWeight="700" fill="#ffffff">
        33
      </text>
    </svg>
  );
}

function RiskScore() {
  return (
    <svg
      role="img"
      aria-label="A risk score made of three stacked parts"
      viewBox="0 0 400 400"
      style={{ display: "block", width: "100%", height: "auto", background: "#8CCBA6" }}
    >
      <text x="200" y="176" textAnchor="middle" fontSize="132" fontWeight="700" fill="#0E3326">
        125
      </text>
      <g className="cv-d">
        <rect x="48" y="238" width={110} height={78} fill="#F5B8CE" />
        <rect x="158" y="238" width={97} height={78} fill="#ffffff" />
        <rect x="255" y="238" width={97} height={78} fill="#0E3326" />
      </g>
    </svg>
  );
}

function WrongMark() {
  return (
    <svg
      role="img"
      aria-label="Fifteen marked sheets with one wrong mark among them"
      viewBox="0 0 400 400"
      style={{ display: "block", width: "100%", height: "auto", background: "#0E3326" }}
    >
      <g className="">
        <rect x="44" y="82" width={48} height={66} rx="5" fill="#ffffff" />
        <path
          d="M55 118l9 10 17-22"
          fill="none"
          stroke="#0E3326"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="">
        <rect x="110" y="82" width={48} height={66} rx="5" fill="#ffffff" />
        <path
          d="M121 118l9 10 17-22"
          fill="none"
          stroke="#0E3326"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="">
        <rect x="176" y="82" width={48} height={66} rx="5" fill="#ffffff" />
        <path
          d="M187 118l9 10 17-22"
          fill="none"
          stroke="#0E3326"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="">
        <rect x="242" y="82" width={48} height={66} rx="5" fill="#F5B8CE" />
        <path
          d="M253 118l9 10 17-22"
          fill="none"
          stroke="#0E3326"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="">
        <rect x="308" y="82" width={48} height={66} rx="5" fill="#ffffff" />
        <path
          d="M319 118l9 10 17-22"
          fill="none"
          stroke="#0E3326"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="">
        <rect x="44" y="166" width={48} height={66} rx="5" fill="#ffffff" />
        <path
          d="M55 202l9 10 17-22"
          fill="none"
          stroke="#0E3326"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="">
        <rect x="110" y="166" width={48} height={66} rx="5" fill="#F5B8CE" />
        <path
          d="M121 202l9 10 17-22"
          fill="none"
          stroke="#0E3326"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="">
        <rect x="176" y="166" width={48} height={66} rx="5" fill="#ffffff" />
        <path
          d="M187 202l9 10 17-22"
          fill="none"
          stroke="#0E3326"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="">
        <rect x="242" y="166" width={48} height={66} rx="5" fill="#ffffff" />
        <path
          d="M253 202l9 10 17-22"
          fill="none"
          stroke="#0E3326"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="cv-b">
        <rect x="308" y="166" width={48} height={66} rx="5" fill="#ffffff" />
        <path
          d="M322 188l20 24M342 188l-20 24"
          fill="none"
          stroke="#960B30"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="">
        <rect x="44" y="250" width={48} height={66} rx="5" fill="#ffffff" />
        <path
          d="M55 286l9 10 17-22"
          fill="none"
          stroke="#0E3326"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="">
        <rect x="110" y="250" width={48} height={66} rx="5" fill="#ffffff" />
        <path
          d="M121 286l9 10 17-22"
          fill="none"
          stroke="#0E3326"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="">
        <rect x="176" y="250" width={48} height={66} rx="5" fill="#ffffff" />
        <path
          d="M187 286l9 10 17-22"
          fill="none"
          stroke="#0E3326"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="">
        <rect x="242" y="250" width={48} height={66} rx="5" fill="#F5B8CE" />
        <path
          d="M253 286l9 10 17-22"
          fill="none"
          stroke="#0E3326"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="">
        <rect x="308" y="250" width={48} height={66} rx="5" fill="#ffffff" />
        <path
          d="M319 286l9 10 17-22"
          fill="none"
          stroke="#0E3326"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/** Drawings for blog posts. A post picks one with "cover" in its front matter. */
export const covers: Record<string, () => ReactElement> = {
  "copied-agent": CopiedAgent,
  praise: Praise,
  "risk-score": RiskScore,
  "wrong-mark": WrongMark,
};

export function Cover({ name }: { name: string }) {
  const Drawing = covers[name] ?? RiskScore;
  return <Drawing />;
}
