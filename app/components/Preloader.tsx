"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

declare global {
  interface Window {
    __afReady?: boolean;
  }
}

export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;
    const num = el.querySelector<HTMLElement>(".pre-num");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("af-seen") === "1";
    } catch {}

    const ready = () => {
      if (window.__afReady) return;
      window.__afReady = true;
      window.dispatchEvent(new Event("af:ready"));
    };
    const finish = () => {
      ready();
      el.style.display = "none";
      root.classList.remove("is-loading");
    };

    if (reduce || seen) {
      finish();
      return;
    }
    try {
      sessionStorage.setItem("af-seen", "1");
    } catch {}

    root.classList.add("is-loading");
    const o = { v: 0 };
    const tl = gsap.timeline({ onComplete: finish });
    tl.from(".pre-mark", { yPercent: 40, opacity: 0, duration: 0.7, ease: "expo.out" })
      .to(
        o,
        {
          v: 100,
          duration: 1.7,
          ease: "power2.inOut",
          onUpdate: () => {
            if (num) num.textContent = String(Math.round(o.v)).padStart(3, "0");
          },
        },
        0.1,
      )
      .to(".pre-bar i", { scaleX: 1, duration: 1.7, ease: "power2.inOut" }, 0.1)
      .to(".pre-inner", { opacity: 0, y: -30, duration: 0.45, ease: "power2.in" }, "+=0.1")
      .call(ready, [], "+=0.15")
      .to(el, { yPercent: -100, duration: 1, ease: "expo.inOut" }, "<");

    return () => {
      tl.kill();
      root.classList.remove("is-loading");
    };
  }, []);

  return (
    <div className="preloader" ref={ref} aria-hidden="true">
      <div className="pre-inner">
        <div className="pre-mark">
          AF<span>.</span>
        </div>
        <div className="pre-meta">
          <span>INITIALISING PORTFOLIO</span>
          <span className="pre-num">000</span>
        </div>
        <div className="pre-bar">
          <i />
        </div>
      </div>
    </div>
  );
}
