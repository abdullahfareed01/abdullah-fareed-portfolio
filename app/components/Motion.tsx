"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { splitDOM } from "../lib/split";

gsap.registerPlugin(ScrollTrigger);

/**
 * Single controller for all scroll-driven motion. Sections are server-rendered
 * markup; behaviour is attached through data-attributes:
 *   data-split[="hero"]  char-by-char mask reveal
 *   data-words           scrubbed word lighting (manifesto)
 *   data-reveal          fade/rise on enter
 *   data-count           number counter
 *   data-hero-in         staggered hero intro
 */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return; // CSS shows everything statically

    root.classList.add("motion-ok");
    const q = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s);
    const qa = <T extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));

    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    if (!window.__afReady) lenis.stop();

    const heroChars: HTMLElement[] = [];
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      /* ---------- text splitting ---------- */
      qa("[data-split]").forEach((el) => {
        const chars = splitDOM(el);
        el.classList.add("split-ready");
        gsap.set(chars, { yPercent: 115 });
        if (el.dataset.split === "hero") {
          heroChars.push(...chars);
        } else {
          gsap.to(chars, {
            yPercent: 0,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.016,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        }
      });

      qa("[data-words]").forEach((el) => {
        const chars = splitDOM(el);
        el.classList.add("split-ready");
        gsap.set(chars, { opacity: 0.13 });
        gsap.to(chars, {
          opacity: 1,
          ease: "none",
          stagger: 0.5,
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
        });
      });

      /* ---------- generic reveals ---------- */
      qa("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 54, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: "power3.out",
            delay: Number(el.dataset.delay ?? 0),
            scrollTrigger: { trigger: el, start: "top 91%", once: true },
          },
        );
      });

      qa("[data-wipe]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 1.3,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });

      /* ---------- counters ---------- */
      qa("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const o = { v: 0 };
        el.textContent = "0";
        gsap.to(o, {
          v: target,
          duration: 1.8,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = String(Math.round(o.v));
          },
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      /* ---------- hero ---------- */
      const intro = () => {
        lenis.start();
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.to(heroChars, { yPercent: 0, duration: 1.4, stagger: 0.022 })
          .fromTo("[data-hero-in]", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.12 }, 0.45)
          .fromTo(".site-header", { yPercent: -100 }, { yPercent: 0, duration: 1 }, 0.5);
      };
      if (window.__afReady) intro();
      else window.addEventListener("af:ready", intro, { once: true });

      gsap.to(".hero-inner", {
        yPercent: 14,
        opacity: 0.1,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".neural-field", {
        yPercent: 22,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });

      /* ---------- marquee driven by scroll velocity ---------- */
      const track = q(".marquee-track");
      if (track) {
        const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
        ScrollTrigger.create({
          onUpdate: (self) => {
            const v = self.getVelocity() / 260;
            const dir = self.direction;
            gsap.to(loop, { timeScale: dir * Math.min(7, 1 + Math.abs(v)), duration: 0.2, overwrite: true });
            gsap.to(loop, { timeScale: dir, duration: 1, delay: 0.2 });
          },
        });
      }

      /* ---------- header hide / show ---------- */
      const header = q(".site-header");
      if (header) {
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const y = self.scroll();
            header.classList.toggle("is-solid", y > 40);
            header.classList.toggle("is-hidden", self.direction === 1 && y > 260);
          },
        });
      }

      /* ---------- desktop-only pinned scenes ---------- */
      mm.add("(min-width: 901px)", () => {
        const wrap = q(".work-pin");
        const trackEl = q(".work-track");
        if (wrap && trackEl) {
          const dist = () => Math.max(0, trackEl.scrollWidth - window.innerWidth);
          gsap.to(trackEl, {
            x: () => -dist(),
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              pin: true,
              scrub: 0.7,
              // If the section is taller than the screen, let it scroll until its
              // bottom (project buttons) is visible before pinning.
              start: () => (wrap.offsetHeight > window.innerHeight ? "bottom bottom" : "top top"),
              end: () => "+=" + dist(),
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                const bar = q(".work-progress i");
                if (bar) bar.style.transform = `scaleX(${self.progress})`;
                const counter = q(".work-counter b");
                if (counter) {
                  const n = Math.min(4, Math.round(self.progress * 4));
                  counter.textContent = String(n + 1).padStart(2, "0");
                }
              },
            },
          });
        }

        const loopPin = q(".loop-pin");
        const steps = qa(".loop-step");
        const lines = qa(".term-line");
        const nodes = qa(".loop-node");
        if (loopPin && steps.length) {
          const setStep = (idx: number) => {
            steps.forEach((s, i) => {
              s.classList.toggle("on", i <= idx);
              s.classList.toggle("current", i === idx);
            });
            nodes.forEach((n, i) => {
              n.classList.toggle("on", i <= idx);
              n.classList.toggle("current", i === idx);
            });
            lines.forEach((l) => l.classList.toggle("on", Number(l.dataset.step) <= idx));
          };
          const ring = q<SVGCircleElement>(".ring-progress");
          const counter = q(".loop-counter b");
          setStep(0);
          ScrollTrigger.create({
            trigger: loopPin,
            pin: true,
            start: () => (loopPin.offsetHeight > window.innerHeight ? "bottom bottom" : "top top"),
            end: () => "+=" + Math.round(window.innerHeight * 1.6),
            invalidateOnRefresh: true,
            scrub: true,
            onUpdate: (self) => {
              const p = self.progress;
              const idx = Math.min(steps.length - 1, Math.floor(p * steps.length));
              setStep(idx);
              if (ring) ring.style.strokeDashoffset = String(1 - p);
              if (counter) counter.textContent = String(idx + 1).padStart(2, "0");
            },
          });
        }
        return () => {
          qa(".loop-step, .loop-node, .term-line").forEach((n) => n.classList.add("on"));
        };
      });
      mm.add("(max-width: 900px)", () => {
        qa(".loop-step, .loop-node, .term-line").forEach((n) => n.classList.add("on"));
      });

      /* ---------- courses: rows rise in, bar + counter run to 100, "Completed" reveals ---------- */
      const courseRows = qa(".course");
      const buildCourse = (row: HTMLElement, tl: gsap.core.Timeline, at: number) => {
        const chars = splitDOM(row.querySelector<HTMLElement>(".course-title")!);
        const pct = row.querySelector<HTMLElement>(".course-pct")!;
        const n = { v: 0 };
        // row rises in, then the title lights up while the bar and counter run to 100
        tl.fromTo(row.querySelectorAll(".course-body, .course-meter"), { y: 60, opacity: 0 }, { y: 0, opacity: 1, ease: "power2.out", duration: 0.22, stagger: 0.04 }, at)
          .fromTo(chars, { opacity: 0.13 }, { opacity: 1, ease: "none", duration: 0.1, stagger: 0.45 / chars.length }, at + 0.1)
          .fromTo(row.querySelector(".course-detail"), { opacity: 0.25 }, { opacity: 1, ease: "none", duration: 0.3 }, at + 0.4)
          .fromTo(row.querySelector(".course-bar"), { scaleX: 0 }, { scaleX: 1, ease: "power2.out", duration: 0.3 }, at)
          .fromTo(n, { v: 0 }, { v: 100, ease: "none", duration: 0.7, onUpdate: () => { pct.textContent = String(Math.round(n.v)); } }, at + 0.1)
          // at 100 the number turns acid and "Completed" slides up out of its mask
          .fromTo(row.querySelector(".course-num"), { color: "#ecebe4" }, { color: "#c6f432", ease: "none", duration: 0.06 }, at + 0.8)
          .fromTo(row.querySelector(".course-done span"), { yPercent: 110 }, { yPercent: 0, ease: "power3.out", duration: 0.15 }, at + 0.8);
      };
      mm.add("(min-width: 901px)", () => {
        const pin = q(".courses-pin");
        if (!pin || !courseRows.length) return;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pin,
            pin: true,
            scrub: 0.6,
            start: () => (pin.offsetHeight > window.innerHeight ? "bottom bottom" : "top top"),
            end: () => "+=" + Math.round(window.innerHeight * 1.7),
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        courseRows.forEach((r, i) => buildCourse(r, tl, i));
      });
      mm.add("(max-width: 900px)", () => {
        courseRows.forEach((r) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: r, start: "top 85%", end: "bottom 55%", scrub: 0.6 } });
          buildCourse(r, tl, 0);
        });
      });

      /* ---------- timeline line draw ---------- */
      const fill = q(".tl-fill");
      if (fill) {
        gsap.fromTo(
          fill,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: ".timeline", start: "top 65%", end: "bottom 60%", scrub: 0.5 },
          },
        );
      }
    });

    /* ---------- anchors through Lenis ---------- */
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href") ?? "";
      const target = id === "#top" ? 0 : document.querySelector<HTMLElement>(id);
      if (target === null) return;
      e.preventDefault();
      lenis.scrollTo(target, { duration: 1.5, easing: (t) => 1 - Math.pow(1 - t, 4) });
    };
    document.addEventListener("click", onClick);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("load", onResize);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", onResize);
      mm.revert();
      ctx.revert();
      // Reset split characters fully so a re-run (strict mode / Fast Refresh) starts clean.
      gsap.set(".c", { clearProps: "transform,opacity" });
      gsap.ticker.remove(tick);
      lenis.destroy();
      root.classList.remove("motion-ok");
    };
  }, []);

  return null;
}
