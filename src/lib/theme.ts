import { useSyncExternalStore } from "react";
import { prefersCalm } from "./motion";
import { THEME_KEY } from "./theme-script";

const root = () => document.documentElement;

function subscribe(onChange: () => void) {
  const device = window.matchMedia("(prefers-color-scheme: dark)");
  const follow = () => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch {}
    if (!saved) root().classList.toggle("night", device.matches);
  };
  const watcher = new MutationObserver(onChange);
  watcher.observe(root(), { attributes: true, attributeFilter: ["class"] });
  device.addEventListener("change", follow);
  return () => {
    watcher.disconnect();
    device.removeEventListener("change", follow);
  };
}

export const useNight = () =>
  useSyncExternalStore(
    subscribe,
    () => root().classList.contains("night"),
    () => false,
  );

/** Switches the theme. The new colours spread out in a circle from the switch. */
export function flipTheme(from: Element) {
  const night = !root().classList.contains("night");
  try {
    localStorage.setItem(THEME_KEY, night ? "dark" : "light");
  } catch {}
  const box = from.getBoundingClientRect();
  root().style.setProperty("--tx", `${box.left + box.width / 2}px`);
  root().style.setProperty("--ty", `${box.top + box.height / 2}px`);
  const apply = () => void root().classList.toggle("night", night);
  if ("startViewTransition" in document && !prefersCalm()) document.startViewTransition(apply);
  else apply();
}
