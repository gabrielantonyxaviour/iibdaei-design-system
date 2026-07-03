"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Mounts once at the page level. Animates every `.reveal-line > span` and
 * `.fade-rise` element on the page EXCEPT those inside the hero (id="hero",
 * which has its own load-time timeline in Hero) and the pillars section
 * (id="build", which has its own scrubbed timeline in Pillars) — matches
 * the reference site's single global sweep, scoped the same way.
 */
export function PageScrollReveals() {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduceMotion) return;

      const isExcluded = (el: Element) =>
        !!el.closest("#hero") || !!el.closest("#build");

      gsap.utils.toArray<HTMLElement>(".reveal-line > span").forEach((span) => {
        if (isExcluded(span)) return;
        gsap.set(span, { yPercent: 110 });
        gsap.to(span, {
          yPercent: 0,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: span, start: "top 88%" },
        });
      });

      gsap.utils.toArray<HTMLElement>(".fade-rise").forEach((el) => {
        if (isExcluded(el)) return;
        gsap.set(el, { autoAlpha: 0, y: 26 });
        gsap.to(el, {
          autoAlpha: 1,
          y: 0,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });

      gsap.utils.toArray<HTMLElement>(".step").forEach((el, i) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 30,
          duration: 0.9,
          ease: "power3.out",
          delay: (i % 4) * 0.06,
          scrollTrigger: { trigger: el, start: "top 92%" },
        });
      });

      const footerWordmark = document.querySelector("footer .font-display");
      if (footerWordmark) {
        gsap.from(footerWordmark, {
          yPercent: 12,
          autoAlpha: 0,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: "footer", start: "top 85%" },
        });
      }
    },
    { scope: scopeRef },
  );

  // Renders nothing visible — this component exists purely to run the
  // effect above once, scoped to the whole document via ScrollTrigger.
  return <div ref={scopeRef} className="hidden" aria-hidden="true" />;
}
