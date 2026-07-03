"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

/**
 * The chosen /products hero background: an animated PCB-trace network,
 * gold "signal" flowing along dashed lines against the dark ink. Full-bleed
 * across the entire hero viewport — the taller viewBox (vs. a content-sized
 * hero) keeps the trace density readable at full-screen height.
 */
export function CircuitNetworkBg() {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!scopeRef.current) return;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const flows = scopeRef.current.querySelectorAll<SVGPathElement>(".net-flow");

      if (reduceMotion) return;

      flows.forEach((path, i) => {
        gsap.to(path, {
          strokeDashoffset: -60,
          duration: 3 + (i % 3),
          repeat: -1,
          ease: "none",
          delay: i * 0.35,
        });
      });
    },
    { scope: scopeRef, dependencies: [] },
  );

  const traces = [
    "M0 120 L220 120 L220 260 L500 260",
    "M0 320 L160 320 L160 90 L420 90 L420 200 L700 200",
    "M0 480 L300 480 L300 380 L580 380",
    "M700 60 L520 60 L520 300 L320 300",
    "M0 620 L200 620 L200 720",
    "M700 500 L560 500 L560 640 L700 640",
    "M240 0 L240 60 L400 60",
    "M340 900 L340 800 L520 800",
  ];

  const nodes = [
    [220, 120], [500, 260], [160, 320], [420, 200], [300, 480], [580, 380],
    [520, 60], [320, 300], [200, 620], [200, 720], [560, 500], [560, 640],
  ];

  return (
    <div ref={scopeRef} className="absolute inset-0 overflow-hidden">
      <svg
        viewBox="0 0 700 900"
        className="h-full w-full text-brand-gold opacity-[0.32]"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {traces.map((d, i) => (
          <path
            key={`base-${i}`}
            d={d}
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            opacity="0.22"
          />
        ))}
        {traces.map((d, i) => (
          <path
            key={`flow-${i}`}
            className="net-flow"
            d={d}
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray="6 14"
            fill="none"
            opacity="0.65"
          />
        ))}
        {nodes.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill="currentColor" opacity="0.5" />
        ))}
      </svg>
      {/* Vignette so the circuit lines don't compete with the headline */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 45%, var(--ink) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
