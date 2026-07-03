"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

import { SERVICES } from "@/lib/constants";
import {
  EmbeddedSchematic,
  SoftwareSchematic,
  MobileSchematic,
  AISchematic,
} from "@/components/services/service-schematics";

gsap.registerPlugin(ScrollTrigger);

// Map to translation keys used under `servicesPage.<key>` — real title,
// description and 6 capabilities per service, already established content.
const translationKeys: Record<string, string> = {
  "embedded-systems": "embeddedSystems",
  "software-development": "softwareDev",
  "ios-android": "iosAndroid",
  ai: "ai",
};

const SCHEMATICS: Record<string, React.ComponentType<{ className?: string }>> = {
  "embedded-systems": EmbeddedSchematic,
  "software-development": SoftwareSchematic,
  "ios-android": MobileSchematic,
  ai: AISchematic,
};

export function ServiceDossier() {
  const t = useTranslations("servicesPage");
  const tList = useTranslations("servicesListPage.dossier");
  const tCommon = useTranslations("common");
  const scopeRef = useRef<HTMLDivElement>(null);
  const articleRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const ITEMS = SERVICES.map((service, i) => {
    const key = translationKeys[service.id];
    const capabilities = Array.from({ length: 6 }, (_, ci) =>
      t(`${key}.capabilities.${ci + 1}`),
    );
    return {
      id: service.id,
      number: String(i + 1).padStart(2, "0"),
      title: t(`${key}.title`),
      description: t(`${key}.description`),
      tagline: tList(`taglines.${service.id}`),
      capabilities,
      route: service.route,
      Schematic: SCHEMATICS[service.id],
    };
  });

  useGSAP(
    () => {
      articleRefs.current.forEach((el, i) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setActiveIndex(i),
          onEnterBack: () => setActiveIndex(i),
        });
      });
    },
    { scope: scopeRef, dependencies: [] },
  );

  const jumpTo = (i: number) => {
    articleRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="dossier"
      ref={scopeRef}
      className="relative bg-ink text-ink-foreground"
    >
      <div className="relative mx-auto flex max-w-[1400px] gap-10 px-5 sm:px-8">
        <nav
          aria-label={tList("indexRailLabel")}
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
                className={`max-w-[16ch] font-mono text-[11px] uppercase tracking-wider transition-colors duration-300 ${
                  activeIndex === i
                    ? "text-ink-foreground"
                    : "text-ink-foreground/40 group-hover:text-ink-foreground/70"
                }`}
              >
                {item.title}
              </span>
            </button>
          ))}
        </nav>

        <div className="min-w-0 flex-1 pt-24">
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
                <div className="lg:col-span-7">
                  <p className="fade-rise font-mono text-[12px] uppercase tracking-[0.18em] text-ink-foreground/40">
                    Discipline {item.number}
                  </p>
                  <h3 className="reveal-line mt-3 w-full">
                    <span className="font-display block text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold leading-[1.05]">
                      {item.title}
                    </span>
                  </h3>
                  <p className="fade-rise mt-4 font-serif text-[19px] italic text-brand-gold">
                    {item.tagline}
                  </p>
                  <p className="fade-rise mt-5 max-w-[52ch] text-[15px] leading-relaxed text-ink-foreground/70">
                    {item.description}
                  </p>

                  <ul className="fade-rise mt-8 grid grid-cols-1 gap-x-8 gap-y-2.5 border-t border-ink-foreground/10 pt-6 sm:grid-cols-2">
                    {item.capabilities.map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-2.5 text-[13.5px] text-ink-foreground/70"
                      >
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-brand-gold" />
                        {c}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={item.route}
                    className="fade-rise mt-8 inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-gold underline-offset-4 hover:underline"
                  >
                    {tCommon("learnMore")}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="lg:col-span-5">
                  <div className="fade-rise flex aspect-square items-center justify-center rounded-[24px] border border-ink-foreground/14 bg-ink-foreground/[0.03] p-10">
                    <item.Schematic className="h-full w-full text-brand-gold" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
