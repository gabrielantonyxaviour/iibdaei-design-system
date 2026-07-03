"use client";

import { useRef } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { GrainOverlay } from "@/components/home/grain-overlay";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const t = useTranslations("hero");
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduceMotion) {
        // Skip the entrance/parallax timeline AND stop the looping video —
        // a full-bleed autoplaying video is exactly the motion this
        // preference asks to avoid. The poster frame remains visible.
        videoRef.current?.pause();
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      gsap.set(".hero-arabic", { autoAlpha: 0, y: 16 });
      gsap.set(".hero-reveal-line > span", { yPercent: 110 });
      gsap.set(".hero-fade-rise", { autoAlpha: 0, y: 24 });

      tl.to(".hero-arabic", { autoAlpha: 1, y: 0, duration: 1.0 }, 0.15)
        .to(
          ".hero-reveal-line > span",
          { yPercent: 0, duration: 1.2, stagger: 0.12 },
          0.25,
        )
        .to(
          ".hero-fade-rise",
          { autoAlpha: 1, y: 0, duration: 1.0, stagger: 0.12 },
          0.7,
        );

      if (videoRef.current) {
        gsap.to(videoRef.current, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    },
    { scope: heroRef },
  );

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-ink"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="/home/poster-celestia.jpg"
      >
        <source src="/home/hero-celestia.mp4" type="video/mp4" />
      </video>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 18%, rgba(201,162,39,0.18) 0%, rgba(201,162,39,0) 55%), radial-gradient(120% 100% at 20% 110%, rgba(11,92,69,0.55) 0%, rgba(11,92,69,0) 60%), linear-gradient(180deg, rgba(14,26,20,0.55) 0%, rgba(14,26,20,0.35) 35%, rgba(14,26,20,0.72) 100%)",
        }}
      />
      <GrainOverlay />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 pt-[88px] sm:px-8 sm:pt-[104px]">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-ink-foreground/65 sm:text-xs">
          <span>{t("location")}</span>
          <span className="hidden sm:inline">
            {t("founded")} · إبداعي
          </span>
          <span>{t("industry")}</span>
        </div>
        <div className="mt-3 h-px w-full bg-ink-foreground/15" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-150px)] max-w-[1200px] flex-col items-center justify-center px-5 text-center sm:px-8">
        <p
          className="hero-arabic mb-6 text-[clamp(2.4rem,9vw,5.5rem)] font-medium leading-none text-brand-gold"
          dir="rtl"
          lang="ar"
        >
          إبداعي
        </p>

        <h1 className="w-full text-ink-foreground">
          <span className="hero-reveal-line reveal-line">
            <span className="block font-serif text-[clamp(1.7rem,6vw,4.6rem)] italic leading-[1.05]">
              {t("titleLine1")}
            </span>
          </span>
          <span className="hero-reveal-line reveal-line">
            <span className="block font-serif text-[clamp(1.35rem,4.9vw,3.7rem)] italic leading-[1.05] text-brand-gold">
              {t("titleLine2")}
            </span>
          </span>
        </h1>

        <p className="hero-fade-rise mt-7 max-w-[54ch] text-[clamp(1rem,1.6vw,1.18rem)] leading-relaxed text-ink-foreground/80">
          {t("subtitle")}
        </p>

        <div className="hero-fade-rise mt-9 flex flex-col items-center gap-3.5 sm:flex-row">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-[15px] font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            {t("ctaPrimary")}
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              className="rtl:rotate-180"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/35 px-7 py-3.5 text-[15px] text-ink-foreground transition-colors hover:border-ink-foreground"
          >
            {t("ctaSecondary")}
          </Link>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-ink-foreground/60">
        {t("scrollCue")}
        <span className="scroll-cue-anim inline-block">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </span>
      </div>
    </section>
  );
}
