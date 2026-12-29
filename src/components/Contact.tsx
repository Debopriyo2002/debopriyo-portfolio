import { ContactTerminal } from "./ContactTerminal";

import { Orb } from "./Orb";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="h-contact"
      style={{
        background: "var(--band)",
        position: "relative",
        isolation: "isolate",
        overflow: "clip",
        padding: "clamp(28px, 3vw, 44px) 0 clamp(56px, 6vw, 96px)",
      }}
    >
      <div className="lt" aria-hidden="true" style={{ position: "absolute", zIndex: -2, inset: 0 }}>
        <Orb x="-8%" y="4%" size="min(620px, 110vw)" color="var(--glow)" opacity={0.8} />
        <Orb x="58%" y="-4%" size="min(620px, 110vw)" color="#8CCBA6" opacity={0.8} reverse />
        <Orb x="60%" y="46%" size="min(560px, 110vw)" color="#960B30" opacity={0.42} />
        <Orb x="4%" y="58%" size="min(560px, 110vw)" color="#8CCBA6" opacity={0.55} reverse />
      </div>
      <div style={{ position: "relative", padding: "clamp(32px, 3.6vw, 54px) 0 clamp(20px, 3vw, 44px)" }}>
        <div
          className="glass pale"
          aria-hidden="true"
          style={{ position: "absolute", zIndex: -1, inset: "0 clamp(14px, 3vw, 44px)", borderRadius: "36px" }}
        />
        <h2
          id="h-contact"
          className="up"
          style={{
            margin: 0,
            padding: "0 clamp(28px, 5.6vw, 80px)",
            fontSize: "clamp(43px, 9.5vw, 158px)",
            lineHeight: 0.9,
            fontWeight: 700,
            fontStretch: "125%",
            letterSpacing: "-.045em",
          }}
        >
          Let’s Collaborate
        </h2>
        <svg
          role="img"
          aria-label="Two people shaking hands"
          viewBox="0 0 1440 560"
          preserveAspectRatio="xMidYMid slice"
          style={{ display: "block", width: "100%", height: "clamp(300px, 39vw, 620px)", margin: "8px 0 0" }}
        >
          <g stroke="#0E3326" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
            <g className="spark" fill="none" stroke="var(--ink)">
              <path d="M720 84 L720 34" />
              <path d="M628 92 L604 48" />
              <path d="M812 92 L836 48" />
              <path d="M548 122 L510 90" />
              <path d="M892 122 L930 90" />
            </g>
            <g className="armR">
              <path d="M676 424 C 720 392 760 360 800 330" fill="none" strokeWidth="62" stroke="#0E3326" />
              <path d="M676 424 C 720 392 760 360 800 330" fill="none" strokeWidth="48" stroke="#8CCBA6" />
              <path d="M616 412 C 670 376 730 340 790 306" fill="none" strokeWidth="62" stroke="#0E3326" />
              <path d="M616 412 C 670 376 730 340 790 306" fill="none" strokeWidth="48" stroke="#8CCBA6" />
              <path d="M552 398 C 610 356 690 312 780 280" fill="none" strokeWidth="62" stroke="#0E3326" />
              <path d="M552 398 C 610 356 690 312 780 280" fill="none" strokeWidth="48" stroke="#8CCBA6" />
              <path
                d="M1070 212 C 980 192 930 176 872 172 C 800 168 740 190 700 222 L 690 330 C 760 392 850 400 920 392 C 960 388 1000 388 1050 392 Z"
                fill="#8CCBA6"
              />
              <path d="M2100 200 L2100 590 L1072 414 L1112 208 Z" fill="#960B30" />
              <path d="M1118 196 L1070 424 L1022 412 L1066 186 Z" fill="var(--ground)" />
            </g>
            <g className="armL">
              <path
                d="M640 372 C 690 394 730 410 772 420 C 800 426 816 398 794 382 C 760 362 720 340 690 322 Z"
                fill="#ffffff"
              />
              <path
                d="M660 340 C 720 370 776 392 826 402 C 858 408 872 374 846 358 C 800 334 750 306 706 284 Z"
                fill="#ffffff"
              />
              <path
                d="M680 300 C 740 330 806 356 860 366 C 894 372 908 336 880 320 C 830 296 776 268 728 244 Z"
                fill="#ffffff"
              />
              <path
                d="M690 256 C 750 284 816 310 872 322 C 908 328 922 292 892 276 C 838 250 780 222 724 204 Z"
                fill="#ffffff"
              />
              <path
                d="M370 214 C 460 192 510 178 570 172 C 640 166 700 186 744 212 C 756 240 730 262 716 268 C 724 290 706 306 694 310 C 698 332 684 346 668 350 C 668 372 650 388 628 388 C 560 392 480 390 390 392 Z"
                fill="#ffffff"
              />
              <path d="M-660 200 L-660 590 L368 414 L328 208 Z" fill="var(--sleeve)" />
              <path d="M322 196 L370 424 L418 412 L374 186 Z" fill="var(--ground)" />
            </g>
            <g className="armR" fill="#8CCBA6">
              <path d="M520 424 C 500 408 512 372 540 372 C 566 374 588 388 600 404 C 606 430 560 446 520 424 Z" />
              <path d="M580 436 C 560 420 572 382 602 382 C 630 384 652 400 662 416 C 666 444 620 458 580 436 Z" />
              <path d="M642 442 C 624 426 636 390 664 390 C 692 392 712 406 720 422 C 724 450 680 462 642 442 Z" />
              <path d="M880 176 C 820 148 760 130 700 126 C 650 122 606 138 596 160 C 588 184 612 196 640 190 C 690 182 740 200 790 230" />
            </g>
          </g>
        </svg>
      </div>

      <ContactTerminal />
    </section>
  );
}
