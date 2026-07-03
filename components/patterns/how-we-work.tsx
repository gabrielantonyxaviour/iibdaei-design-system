"use client";

import { useTranslations } from "next-intl";

const STEP_IDS = ["design", "build", "manufacture", "run"] as const;
const STEP_NUMBERS = ["01", "02", "03", "04"];

export function HowWeWork() {
  const t = useTranslations("howWeWork");

  return (
    <section className="relative bg-sand">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="max-w-[42ch]">
          <p className="text-[11px] uppercase tracking-[0.22em] text-brand-gold">
            {t("eyebrow")}
          </p>
          <h2 className="font-display mt-5 text-[clamp(2rem,5vw,3.6rem)] font-bold leading-[1.0] text-foreground">
            {t("heading")}
          </h2>
        </div>

        <div className="mt-16 grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {STEP_IDS.map((id, i) => (
            <div
              key={id}
              className={`step py-8 lg:py-10 ${
                i < STEP_IDS.length - 1
                  ? "border-b border-border sm:border-b-0 lg:border-r"
                  : ""
              } ${i === 0 ? "lg:pr-8" : i === STEP_IDS.length - 1 ? "lg:pl-8" : "lg:px-8"}`}
            >
              <div className="flex items-baseline gap-3">
                <span className="font-display text-lg font-bold text-brand-gold">
                  {STEP_NUMBERS[i]}
                </span>
                <h3 className="font-display text-2xl font-bold text-primary">
                  {t(`steps.${id}.title`)}
                </h3>
              </div>
              <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-muted-foreground">
                {t(`steps.${id}.description`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
