"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Custom cursor (dot + lagging ring with label) and magnetic elements. Fine pointers only. */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!fine || reduce || !dot || !ring || !label) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });
    const dx = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3" });
    const dy = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3" });
    const rx = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });

    let mag: HTMLElement | null = null;
    let shown = false;

    const onMove = (e: MouseEvent) => {
      if (!shown) {
        shown = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);

      const target = e.target as Element | null;
      const text = target?.closest?.("[data-cursor]")?.getAttribute("data-cursor") ?? "";
      const interactive = !!target?.closest?.("a, button, summary, [role='button']");
      ring.classList.toggle("is-link", interactive && !text);
      ring.classList.toggle("is-label", !!text);
      label.textContent = text;

      const m = (target?.closest?.("[data-magnetic]") as HTMLElement | null) ?? null;
      if (m !== mag) {
        if (mag) gsap.to(mag, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
        mag = m;
      }
      if (mag) {
        const r = mag.getBoundingClientRect();
        gsap.to(mag, {
          x: (e.clientX - (r.left + r.width / 2)) * 0.28,
          y: (e.clientY - (r.top + r.height / 2)) * 0.28,
          duration: 0.4,
          ease: "power3.out",
        });
      }
    };
    // Over the acid-green contact section the green cursor vanishes, so switch it to black
    // (except on the black orb, where green stays readable).
    let lastX = -1;
    let lastY = -1;
    const syncTone = () => {
      if (lastX < 0) return;
      const el = document.elementFromPoint(lastX, lastY);
      const onAcid = !!el?.closest(".contact") && !el.closest(".contact-orb");
      dot.classList.toggle("on-acid", onAcid);
      ring.classList.toggle("on-acid", onAcid);
    };
    const track = (e: MouseEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      syncTone();
    };
    const onLeave = () => {
      shown = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };
    const onDown = () => ring.classList.add("is-down");
    const onUp = () => ring.classList.remove("is-down");

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousemove", track);
    window.addEventListener("scroll", syncTone, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousemove", track);
      window.removeEventListener("scroll", syncTone);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true">
        <span ref={labelRef} />
      </div>
    </>
  );
}
