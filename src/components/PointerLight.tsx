"use client";

import { useEffect } from "react";
import { prefersCalm } from "@/lib/motion";

/** Follows the mouse: a light on glass panels, a tilt on cards and a small shift in the hero. */
export function PointerLight() {
  useEffect(() => {
    let tilted: HTMLElement | null = null;
    const level = () => {
      tilted?.style.setProperty("--rx", "0deg");
      tilted?.style.setProperty("--ry", "0deg");
      tilted = null;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !(e.target instanceof Element)) return;
      const calm = prefersCalm();
      const glass = e.target.closest<HTMLElement>(".glass");
      if (glass) {
        const box = glass.getBoundingClientRect();
        glass.style.setProperty("--mx", `${e.clientX - box.left}px`);
        glass.style.setProperty("--my", `${e.clientY - box.top}px`);
      }
      const card = e.target.closest<HTMLElement>(".post");
      if (card !== tilted) level();
      if (card && !calm) {
        const box = card.getBoundingClientRect();
        tilted = card;
        card.style.setProperty("--ry", `${((e.clientX - box.left) / box.width - 0.5) * 9}deg`);
        card.style.setProperty("--rx", `${(0.5 - (e.clientY - box.top) / box.height) * 7}deg`);
      }
      const hero = e.target.closest<HTMLElement>(".hero");
      if (hero && !calm) {
        const box = hero.getBoundingClientRect();
        hero.style.setProperty("--px", `${(e.clientX - box.left) / box.width - 0.5}`);
        hero.style.setProperty("--py", `${(e.clientY - box.top) / box.height - 0.5}`);
      }
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", level);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", level);
    };
  }, []);
  return null;
}
