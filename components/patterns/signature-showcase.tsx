"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

import { GrainOverlay } from "@/components/home/grain-overlay";
import { ProductImage } from "@/components/products/product-image";
import type { Product } from "@/lib/types/database";

gsap.registerPlugin(ScrollTrigger);

// Real flagship SKUs. Spec rows are transcribed from the actual RT-RMC-GX
// technical data sheet (rax-tech.com) — the other two don't have a published
// spec sheet yet, so they show applications drawn from their real category
// context instead of invented numbers.
const SIGNATURE_META = [
  {
    id: "icm",
    number: "01",
    model: "RT-ICM",
    specKeys: null,
  },
  {
    id: "rmc",
    number: "02",
    model: "RT-RMC-GX",
    specKeys: [
      { key: "digitalInput", value: "16 inputs" },
      { key: "camera", value: "2MP, IR night vision" },
      { key: "display", value: "OLED 128×64" },
      { key: "accessControl", value: "2× Wiegand reader" },
      { key: "communication", value: "Ethernet 100Mbps + MODBUS" },
      { key: "protocol", value: "SIA, TCP/IP" },
      { key: "power", value: "100–240V AC / 12V DC" },
      { key: "dimensions", value: "430 × 44.5 × 230mm" },
      { key: "certification", value: "CE, RoHS, ISO 9001:2015" },
    ],
  },
  {
    id: "aas",
    number: "03",
    model: "RT-HSE-AAS",
    specKeys: null,
  },
] as const;

interface SignatureShowcaseProps {
  products: Record<
    string,
    Pick<Product, "name" | "image" | "catalogUrl"> | null
  >;
}

export function SignatureShowcase({ products }: SignatureShowcaseProps) {
  const t = useTranslations("productsPage.signature");
  const scopeRef = useRef<HTMLDivElement>(null);
  const articleRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const ITEMS = SIGNATURE_META.map((meta) => ({
    ...meta,
    data: products[meta.model] ?? null,
    tagline: t(`items.${meta.id}.tagline`),
    description: t(`items.${meta.id}.description`),
    applications: t.raw(`items.${meta.id}.applications`) as string[],
    specs: meta.specKeys?.map((s) => ({
      label: t(`specLabels.${s.key}`),
      value: s.value,
    })),
  }));

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      articleRefs.current.forEach((el, i) => {
        if (!el) return;

        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setActiveIndex(i),
          onEnterBack: () => setActiveIndex(i),
        });

        if (reduceMotion) return;

        const traces = el.querySelectorAll<SVGPathElement>(".trace-path");
        traces.forEach((path) => {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        });

        ScrollTrigger.create({
          trigger: el,
          start: "top 72%",
          once: true,
          onEnter: () =>
            gsap.to(traces, {
              strokeDashoffset: 0,
              duration: 1.2,
              ease: "power2.inOut",
              stagger: 0.12,
            }),
        });
      });
    },
    { scope: scopeRef, dependencies: [] },
  );

  const jumpTo = (i: number) => {
    articleRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="signature" ref={scopeRef} className="relative bg-ink text-ink-foreground">
      <GrainOverlay />
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 pt-24 pb-4 sm:px-8 sm:pt-32">
        <p className="reveal-line">
          <span className="block text-[11px] uppercase tracking-[0.22em] text-brand-gold">
            {t("eyebrow")}
          </span>
        </p>
        <h2 className="reveal-line mt-5 w-full">
          <span className="font-display block max-w-[20ch] text-[clamp(2rem,5.5vw,4.4rem)] font-bold leading-[0.98]">
            {t("heading")}
          </span>
        </h2>
      </div>

      <div className="relative mx-auto flex max-w-[1400px] gap-10 px-5 sm:px-8">
        {/* Click-to-jump index rail — no scroll-jacking, just a sticky map */}
        <nav
          aria-label={t("indexRailLabel")}
          className="sticky top-32 hidden h-fit shrink-0 flex-col gap-7 pt-24 lg:flex"
        >
          {ITEMS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpTo(i)}
              className="group flex items-center gap-3 text-left"
              aria-current={activeIndex === i}
            >
              <span
                className={`font-mono text-[11px] transition-colors duration-300 ${
                  activeIndex === i ? "text-brand-gold" : "text-ink-foreground/30"
                }`}
              >
                {item.number}
              </span>
              <span
                className={`h-px bg-ink-foreground/20 transition-all duration-300 ${
                  activeIndex === i ? "w-12 bg-brand-gold" : "w-6 group-hover:w-9"
                }`}
              />
              <span
                className={`font-mono text-[11px] uppercase tracking-wider transition-colors duration-300 ${
                  activeIndex === i
                    ? "text-ink-foreground"
                    : "text-ink-foreground/40 group-hover:text-ink-foreground/70"
                }`}
              >
                {item.model}
              </span>
            </button>
          ))}
        </nav>

        <div className="min-w-0 flex-1">
          {ITEMS.map((item, i) => (
            <article
              key={item.id}
              ref={(el) => {
                articleRefs.current[i] = el;
              }}
              className="relative border-t border-ink-foreground/10 py-20 sm:py-28"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 right-0 select-none font-mono text-[22vw] font-bold leading-none text-ink-foreground/[0.035] sm:text-[10rem]"
              >
                {item.number}
              </span>

              <div className="relative grid gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-5">
                  <p className="fade-rise font-mono text-[12px] uppercase tracking-[0.18em] text-ink-foreground/40">
                    {item.model}
                  </p>
                  <h3 className="reveal-line mt-3 w-full">
                    <span className="font-display block text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold leading-[1.05]">
                      {item.data?.name ?? item.model}
                    </span>
                  </h3>
                  <p className="fade-rise mt-4 font-serif text-[19px] italic text-brand-gold">
                    {item.tagline}
                  </p>
                  <p className="fade-rise mt-5 max-w-[50ch] text-[15px] leading-relaxed text-ink-foreground/70">
                    {item.description}
                  </p>

                  <div className="fade-rise mt-7 flex flex-wrap gap-2">
                    {item.applications.map((a) => (
                      <span
                        key={a}
                        className="rounded-full border border-ink-foreground/15 px-3 py-1 text-[11px] text-ink-foreground/55"
                      >
                        {a}
                      </span>
                    ))}
                  </div>

                  {item.data?.catalogUrl && (
                    <a
                      href={item.data.catalogUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="fade-rise mt-8 inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-gold underline-offset-4 hover:underline"
                    >
                      {t("datasheet")}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <div className="lg:col-span-7">
                  <div className="fade-rise relative">
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-3 z-10 h-[calc(100%+24px)] w-[calc(100%+24px)] text-brand-gold"
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                    >
                      <path
                        className="trace-path"
                        d="M0 16 L0 0 L16 0"
                        stroke="currentColor"
                        strokeWidth="0.6"
                        fill="none"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        className="trace-path"
                        d="M100 84 L100 100 L84 100"
                        stroke="currentColor"
                        strokeWidth="0.6"
                        fill="none"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                    <figure className="relative aspect-[5/4] overflow-hidden rounded-[24px] border border-ink-foreground/14 bg-ink-foreground/[0.03] sm:aspect-[4/3]">
                      <ProductImage
                        src={item.data?.image ?? null}
                        alt={item.data?.name ?? item.model}
                        model={item.model}
                        className="p-10 sm:p-14"
                      />
                    </figure>
                  </div>

                  {item.specs && (
                    <dl className="fade-rise mt-8 grid grid-cols-1 gap-x-8 gap-y-0 border-t border-ink-foreground/10 sm:grid-cols-2">
                      {item.specs.map((s) => (
                        <div
                          key={s.label}
                          className="flex items-baseline justify-between gap-4 border-b border-ink-foreground/8 py-2.5 text-[13px]"
                        >
                          <dt className="text-ink-foreground/45">{s.label}</dt>
                          <dd className="text-right font-mono text-ink-foreground/85">
                            {s.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
