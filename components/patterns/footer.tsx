"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Facebook,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { useTranslations } from "next-intl";

import {
  SITE_CONTACT,
  SOCIAL_LINKS,
  PRODUCT_CATEGORIES,
  SERVICES,
} from "@/lib/constants";
import { Separator } from "@/components/ui/separator";
import { GrainOverlay } from "@/components/home/grain-overlay";

// Map for product link translations
const productTranslationKeys: Record<string, string> = {
  iot: "iot",
  "e-surveillance": "eSurveillance",
  software: "software",
  "marine-technology": "marineTechnology",
  hse: "hse",
  automation: "automation",
};

// Map for service link translations
const serviceTranslationKeys: Record<string, string> = {
  "embedded-systems": "embeddedSystems",
  "software-development": "softwareDev",
  "ios-android": "iosAndroid",
  ai: "ai",
};

// Custom X (formerly Twitter) icon
const XIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socialIcons = {
  Facebook,
  Linkedin,
  Instagram,
  X: XIcon,
};

interface FooterProps {
  showGallery?: boolean;
  showCareers?: boolean;
}

export function Footer({ showGallery, showCareers }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const t = useTranslations("footer");
  const tCompany = useTranslations("company");
  const tCommon = useTranslations("common");
  const tProducts = useTranslations("footer.productLinks");
  const tServices = useTranslations("footer.serviceLinks");

  return (
    <footer className="relative overflow-hidden bg-ink text-ink-foreground">
      <GrainOverlay />
      <div className="relative mx-auto max-w-[1400px] px-5 pt-20 pb-10 sm:px-8">
        {/* Logo mark + giant wordmark */}
        <div className="flex items-center gap-4 border-b border-ink-foreground/15 pb-10 sm:gap-6">
          <Image
            src="/brand/logo-mark.png"
            alt="iibdaei"
            width={96}
            height={96}
            className="h-12 w-12 flex-shrink-0 sm:h-16 sm:w-16 md:h-20 md:w-20"
          />
          <p className="font-display text-[clamp(2.4rem,12vw,10rem)] font-extrabold leading-[0.85] tracking-tighter">
            iibda<span className="text-brand-gold">e</span>i
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <p className="max-w-sm text-sm text-ink-foreground/65">
              {tCompany("description")}
            </p>

            {/* Contact Info */}
            <div className="mt-4 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-gold" />
                <p className="text-xs text-ink-foreground/65 sm:text-sm">
                  {tCommon("riyadh")}
                  <br />
                  {tCommon("saudiArabia")}
                </p>
              </div>
              {SITE_CONTACT.phone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 flex-shrink-0 text-brand-gold" />
                  <a
                    href={`tel:${SITE_CONTACT.phone}`}
                    className="text-xs text-ink-foreground/65 hover:text-ink-foreground sm:text-sm"
                  >
                    {SITE_CONTACT.phone}
                  </a>
                </div>
              )}
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 flex-shrink-0 text-brand-gold" />
                <a
                  href={`mailto:${SITE_CONTACT.email}`}
                  className="text-xs text-ink-foreground/65 hover:text-ink-foreground sm:text-sm"
                >
                  {SITE_CONTACT.email}
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-5 flex gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon =
                  socialIcons[social.icon as keyof typeof socialIcons];
                return (
                  <motion.a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-foreground/10 transition-colors hover:bg-brand-gold hover:text-ink"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="mb-3 text-sm font-semibold sm:text-base">
              {t("products")}
            </h3>
            <ul className="space-y-2">
              {PRODUCT_CATEGORIES.map((product) => (
                <li key={product.id}>
                  <Link
                    href={product.route}
                    className="text-xs text-ink-foreground/65 transition-colors hover:text-brand-gold sm:text-sm"
                  >
                    {tProducts(
                      productTranslationKeys[product.id] || product.id,
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-3 text-sm font-semibold sm:text-base">
              {t("services")}
            </h3>
            <ul className="space-y-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.route}
                    className="text-xs text-ink-foreground/65 transition-colors hover:text-brand-gold sm:text-sm"
                  >
                    {tServices(
                      serviceTranslationKeys[service.id] || service.id,
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-3 text-sm font-semibold sm:text-base">
              {t("company")}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-xs text-ink-foreground/65 transition-colors hover:text-brand-gold sm:text-sm"
                >
                  {t("aboutUs")}
                </Link>
              </li>
              {showCareers && (
                <li>
                  <Link
                    href="/careers"
                    className="text-xs text-ink-foreground/65 transition-colors hover:text-brand-gold sm:text-sm"
                  >
                    {t("careers")}
                  </Link>
                </li>
              )}
              {showGallery && (
                <li>
                  <Link
                    href="/gallery"
                    className="text-xs text-ink-foreground/65 transition-colors hover:text-brand-gold sm:text-sm"
                  >
                    {t("gallery")}
                  </Link>
                </li>
              )}
              <li>
                <Link
                  href="/contact"
                  className="text-xs text-ink-foreground/65 transition-colors hover:text-brand-gold sm:text-sm"
                >
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-ink-foreground/15" />

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
          <p className="text-center text-xs text-ink-foreground/50 sm:text-sm">
            &copy; {currentYear} {tCompany("name")}. {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
