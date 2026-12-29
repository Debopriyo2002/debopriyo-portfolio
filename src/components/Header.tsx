"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { css } from "@/lib/css";
import { emailLink, resumePath, sections, site } from "@/lib/site";
import { flipTheme, useNight } from "@/lib/theme";
import { Icon } from "./Icon";
import { RollText } from "./RollText";

/** Which menu item lights up while each part of the page is on screen. */
const areas: Record<string, string> = {
  "top-hero": "",
  about: "about",
  blogs: "blogs",
  work: "work",
  agentlink: "work",
  argus: "work",
  roomies: "work",
  clients: "work",
  background: "background",
  words: "",
  contact: "contact",
};

export function Header({ hasPosts }: { hasPosts: boolean }) {
  const pathname = usePathname();
  const night = useNight();
  const [seen, setSeen] = useState("");
  const [open, setOpen] = useState(false);
  const holder = useRef<HTMLDivElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  /** A jump within the home page, or a link back to that part of it from any other page. */
  const to = (id: string) => (pathname === "/" ? `#${id}` : `/#${id}`);
  const current = pathname === "/" ? seen : pathname.startsWith("/blog") ? "blogs" : "";
  const items = sections.filter((s) => s.id !== "blogs" || hasPosts);
  const close = () => setOpen(false);

  useEffect(() => {
    if (pathname !== "/") return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setSeen(areas[entry.target.id] ?? "")),
      { rootMargin: "-40% 0px -59% 0px" },
    );
    Object.keys(areas).forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (e.target instanceof Node && !holder.current?.contains(e.target)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      burger.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div ref={holder} className="bar-holder">
      <nav className="bar-top" aria-label="Main">
        <a className="brand" href={to("top")} onClick={close}>
          {site.shortName}
        </a>
        <div className="links">
          {items.map(({ name, id }) => (
            <a key={id} className="roll" href={to(id)} aria-label={name} aria-current={current === id || undefined}>
              <RollText text={name} />
            </a>
          ))}
        </div>
        <button
          className="lamp-sw"
          type="button"
          role="switch"
          aria-checked={night}
          aria-label="Dark mode"
          onClick={(e) => flipTheme(e.currentTarget)}
        >
          <i style={{ left: "12px", top: "11px" }} />
          <i style={{ left: "23px", top: "20px" }} />
          <i style={{ left: "13px", top: "26px" }} />
          <span className="knb" />
        </button>
        <button
          ref={burger}
          className="burger"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((was) => !was)}
        >
          <span className={open ? "brg x" : "brg"} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
      </nav>
      <nav id="menu" className={open ? "menu on" : "menu"} aria-label="Menu">
        <ul>
          {items.map(({ name, id }, n) => (
            <li key={id} style={css({ "--n": n })}>
              <a href={to(id)} aria-current={current === id || undefined} onClick={close}>
                {name}
              </a>
            </li>
          ))}
        </ul>
        <div className="quick">
          <a className="em" {...emailLink} onClick={close}>
            <Icon name="mail" size={22} />
            Email me
          </a>
          <a href={to("work")} onClick={close}>
            <Icon name="down" size={22} />
            See my work
          </a>
          <a className="wide-link" href={resumePath} download onClick={close}>
            <Icon name="download" size={22} />
            Download resume
          </a>
        </div>
      </nav>
    </div>
  );
}
