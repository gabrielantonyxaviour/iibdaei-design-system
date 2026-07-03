"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

import { SITE_CONTACT } from "@/lib/constants";

export function ContactPanel() {
  const t = useTranslations("contactPanel");
  const tCommon = useTranslations("common");

  return (
    <section className="relative bg-sand">
      <div className="mx-auto max-w-[1400px] px-5 py-28 sm:px-8 sm:py-40">
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.22em] text-brand-gold">
              {t("eyebrow")}
            </p>
            <h2 className="mt-6 w-full">
              <span className="reveal-line">
                <span className="font-serif block text-[clamp(2.2rem,6.4vw,4.8rem)] italic leading-[1.05] text-foreground">
                  {t("titleLine1")}
                </span>
              </span>
              <span className="reveal-line">
                <span className="font-display block text-[clamp(2.2rem,6.4vw,4.8rem)] font-bold leading-[1.05] text-primary">
                  {t("titleLine2")}
                </span>
              </span>
            </h2>
            <p className="fade-rise mt-8 max-w-[48ch] text-[clamp(1rem,1.4vw,1.15rem)] leading-relaxed text-muted-foreground">
              {t("description")}
            </p>
            <div className="fade-rise mt-10 flex flex-col gap-3.5 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-[15px] font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                dir="ltr"
              >
                {SITE_CONTACT.email}
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="border-border lg:col-span-5 lg:border-l lg:pl-12">
            <div className="space-y-9">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {t("headquarters")}
                </p>
                <p className="font-display mt-2 text-xl font-bold text-foreground">
                  {tCommon("riyadh")}, {tCommon("saudiArabia")}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {t("founded")}
                </p>
                <p className="font-display mt-2 text-xl font-bold text-foreground">
                  2026 · إبداعي
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {t("focus")}
                </p>
                <p className="font-display mt-2 text-xl font-bold text-primary">
                  {t("focusValue")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
