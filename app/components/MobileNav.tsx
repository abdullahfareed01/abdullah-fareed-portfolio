"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const links = [
  ["#about", "About"],
  ["#work", "Work"],
  ["#loop", "Agents"],
  ["#stack", "Stack"],
  ["#journey", "Journey"],
  ["#contact", "Contact"],
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.documentElement.classList.add("menu-open");
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("menu-open");
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const menu = (
    <nav id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`} aria-label="Mobile navigation" data-lenis-prevent inert={!open}>
      {links.map(([href, label], i) => (
        <a key={href} href={href} style={{ transitionDelay: open ? `${120 + i * 55}ms` : "0ms" }} onClick={() => setOpen(false)}>
          <small>0{i + 1}</small>
          {label}
        </a>
      ))}
      <a className="mobile-mail" href="mailto:abdullahfareedssuet@gmail.com" onClick={() => setOpen(false)}>
        abdullahfareedssuet@gmail.com ↗
      </a>
    </nav>
  );

  return (
    <div className={`mobile-nav${open ? " is-open" : ""}`}>
      <button
        type="button"
        className="mobile-toggle"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
      </button>
      {mounted && createPortal(menu, document.body)}
    </div>
  );
}
