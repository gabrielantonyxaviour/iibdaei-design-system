"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Each schematic is self-contained: it draws its own trace paths in once,
 * the moment it scrolls into view, independent of the parent dossier
 * section's own reveal timing.
 */
function useSchematicReveal(svgRef: React.RefObject<SVGSVGElement | null>) {
  useGSAP(
    () => {
      if (!svgRef.current) return;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const traces = svgRef.current.querySelectorAll<SVGPathElement>(".s-trace");
      const nodes = svgRef.current.querySelectorAll<SVGElement>(".s-node");
      const fades = svgRef.current.querySelectorAll<SVGElement>(".s-fade");

      if (reduceMotion) {
        gsap.set([traces, nodes, fades], { opacity: 1 });
        return;
      }

      traces.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set(nodes, { scale: 0, transformOrigin: "center" });
      gsap.set(fades, { opacity: 0 });

      ScrollTrigger.create({
        trigger: svgRef.current,
        start: "top 78%",
        once: true,
        onEnter: () => {
          const tl = gsap.timeline();
          tl.to(traces, {
            strokeDashoffset: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: "power2.inOut",
          })
            .to(
              nodes,
              { scale: 1, duration: 0.35, stagger: 0.04, ease: "back.out(2)" },
              "-=0.5",
            )
            .to(fades, { opacity: 1, duration: 0.6, stagger: 0.05 }, "-=0.4");
        },
      });
    },
    { scope: svgRef, dependencies: [] },
  );
}

const strokeProps = {
  stroke: "currentColor",
  strokeWidth: 1.4,
  fill: "none",
  vectorEffect: "non-scaling-stroke" as const,
};

export function EmbeddedSchematic({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  useSchematicReveal(svgRef);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
    >
      <rect
        className="s-fade"
        x="70"
        y="72"
        width="60"
        height="56"
        rx="2"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.35"
        fill="none"
      />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className="s-fade" opacity="0.35">
          <line x1="64" y1={84 + i * 12} x2="70" y2={84 + i * 12} {...strokeProps} strokeWidth={0.8} />
          <line x1="130" y1={84 + i * 12} x2="136" y2={84 + i * 12} {...strokeProps} strokeWidth={0.8} />
        </g>
      ))}
      <path className="s-trace" d="M40 40 L70 40 L70 72" {...strokeProps} />
      <path className="s-trace" d="M160 40 L130 40 L130 72" {...strokeProps} />
      <path className="s-trace" d="M40 160 L40 100 L70 100" {...strokeProps} />
      <path className="s-trace" d="M160 160 L160 100 L130 100" {...strokeProps} />
      <path className="s-trace" d="M100 30 L100 72" {...strokeProps} />
      <path className="s-trace" d="M100 128 L100 170" {...strokeProps} />
      <circle className="s-node" cx="40" cy="40" r="3" fill="currentColor" />
      <circle className="s-node" cx="160" cy="40" r="3" fill="currentColor" />
      <circle className="s-node" cx="40" cy="160" r="3" fill="currentColor" />
      <circle className="s-node" cx="160" cy="160" r="3" fill="currentColor" />
      <circle className="s-node" cx="100" cy="30" r="3" fill="currentColor" />
      <circle className="s-node" cx="100" cy="170" r="3" fill="currentColor" />
    </svg>
  );
}

export function SoftwareSchematic({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  useSchematicReveal(svgRef);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
    >
      <rect className="s-fade" x="16" y="86" width="44" height="32" rx="3" {...strokeProps} strokeWidth={1} opacity="0.5" />
      <rect className="s-fade" x="78" y="86" width="44" height="32" rx="3" {...strokeProps} strokeWidth={1} opacity="0.5" />
      <rect className="s-fade" x="140" y="86" width="44" height="32" rx="3" {...strokeProps} strokeWidth={1} opacity="0.5" />
      <path className="s-trace" d="M60 102 L78 102" {...strokeProps} />
      <path className="s-trace" d="M122 102 L140 102" {...strokeProps} />
      <path className="s-trace" d="M100 60 L100 86" {...strokeProps} />
      <path className="s-trace" d="M100 118 L100 150" {...strokeProps} />
      <path className="s-fade" d="M86 48 L114 48 L114 60 L86 60 Z" {...strokeProps} strokeWidth={1} opacity="0.5" />
      <circle className="s-node" cx="69" cy="102" r="2.5" fill="currentColor" />
      <circle className="s-node" cx="131" cy="102" r="2.5" fill="currentColor" />
      <circle className="s-node" cx="100" cy="102" r="2.5" fill="currentColor" />
      {[0, 1, 2].map((i) => (
        <line
          key={i}
          className="s-fade"
          x1="90"
          y1={150 + i * 6}
          x2={90 + 10 + i * 4}
          y2={150 + i * 6}
          {...strokeProps}
          strokeWidth={1}
          opacity="0.5"
        />
      ))}
    </svg>
  );
}

export function MobileSchematic({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  useSchematicReveal(svgRef);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
    >
      <path
        className="s-trace"
        d="M74 24 h52 a10 10 0 0 1 10 10 v132 a10 10 0 0 1 -10 10 h-52 a10 10 0 0 1 -10 -10 v-132 a10 10 0 0 1 10 -10 Z"
        {...strokeProps}
      />
      <line className="s-fade" x1="90" y1="34" x2="110" y2="34" {...strokeProps} strokeWidth={2} opacity="0.6" />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          className="s-fade"
          x="76"
          y={54 + i * 24}
          width="48"
          height="16"
          rx="2.5"
          {...strokeProps}
          strokeWidth={1}
          opacity="0.5"
        />
      ))}
      <circle className="s-node" cx="100" cy="166" r="4" {...strokeProps} strokeWidth={1.4} />
    </svg>
  );
}

export function AISchematic({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  useSchematicReveal(svgRef);

  const layer1 = [50, 100, 150];
  const layer2 = [35, 75, 115, 155];
  const layer3 = [60, 100, 140];

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
    >
      {layer1.map((y1) =>
        layer2.map((y2) => (
          <path
            key={`a-${y1}-${y2}`}
            className="s-trace"
            d={`M40 ${y1} L100 ${y2}`}
            {...strokeProps}
            strokeWidth={0.8}
            opacity={0.5}
          />
        )),
      )}
      {layer2.map((y2) =>
        layer3.map((y3) => (
          <path
            key={`b-${y2}-${y3}`}
            className="s-trace"
            d={`M100 ${y2} L160 ${y3}`}
            {...strokeProps}
            strokeWidth={0.8}
            opacity={0.5}
          />
        )),
      )}
      {layer1.map((y) => (
        <circle key={`n1-${y}`} className="s-node" cx="40" cy={y} r="4" fill="currentColor" />
      ))}
      {layer2.map((y) => (
        <circle key={`n2-${y}`} className="s-node" cx="100" cy={y} r="3.5" fill="currentColor" />
      ))}
      {layer3.map((y) => (
        <circle key={`n3-${y}`} className="s-node" cx="160" cy={y} r="4" fill="currentColor" />
      ))}
    </svg>
  );
}
