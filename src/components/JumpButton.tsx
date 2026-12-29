"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";

/** The round button on phones: down to the first section, then back to the top. The ring shows progress. */
export function JumpButton() {
  const home = usePathname() === "/";
  const [deep, setDeep] = useState(false);

  useEffect(() => {
    const check = () => setDeep(window.scrollY > window.innerHeight * 0.6);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  const jump = () => (deep ? window.scrollTo({ top: 0 }) : document.getElementById("about")?.scrollIntoView());

  return (
    <button
      className={`jump${deep ? " up1" : ""}${!deep && !home ? " off" : ""}`}
      type="button"
      aria-label={deep ? "Scroll to top" : "Scroll down"}
      onClick={jump}
    >
      <svg className="ring" aria-hidden="true" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="27" pathLength="100" />
      </svg>
      <span className="arr">
        <Icon name="down" size={26} />
      </span>
    </button>
  );
}
