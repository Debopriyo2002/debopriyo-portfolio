"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const parts = "main > section, main > header, footer";

/** Pauses looping animations in sections nobody is looking at, which saves battery and keeps scrolling smooth. */
export function RestOffscreen() {
  const pathname = usePathname();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.target.classList.toggle("resting", !entry.isIntersecting)),
      { rootMargin: "120px 0px" },
    );
    document.querySelectorAll(parts).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  /**
   * While the page loads, the browser skips sections that are off screen (see .laid in globals.css). Once it is quiet,
   * they are laid out one at a time. A jump to a section finishes them all first, so it lands in the right place.
   */
  useEffect(() => {
    const waiting = [...document.querySelectorAll(parts)];
    let timer = 0;
    const finish = () => {
      clearTimeout(timer);
      waiting.splice(0).forEach((el) => el.classList.add("laid"));
    };
    const next = () => {
      waiting.shift()?.classList.add("laid");
      if (waiting.length) timer = window.setTimeout(next, 60);
    };
    const jump = (e: Event) => {
      if (e.target instanceof Element && e.target.closest('a[href*="#"], .jump')) finish();
    };
    const start = () => (timer = window.setTimeout(next, 400));
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    document.addEventListener("click", jump, true);
    window.addEventListener("beforeprint", finish);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", start);
      document.removeEventListener("click", jump, true);
      window.removeEventListener("beforeprint", finish);
    };
  }, [pathname]);

  return null;
}
