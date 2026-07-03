"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";
import { SERVICES } from "@/lib/constants";
import { trackNavClick, trackCTA } from "@/lib/analytics";
import { LanguageSwitcher } from "@/components/language-switcher";
import { GrainOverlay } from "@/components/home/grain-overlay";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

// Map service ids to their translation keys under the `servicesPage` namespace.
const serviceTranslationKeys: Record<string, string> = {
  "embedded-systems": "embeddedSystems",
  "software-development": "softwareDev",
  "ios-android": "iosAndroid",
  ai: "ai",
};

interface NavbarProps {
  showGallery?: boolean;
  showCareers?: boolean;
}

export function Navbar({ showGallery, showCareers }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const pathname = usePathname();
  const t = useTranslations("common");
  const tNav = useTranslations("nav");
  const tServices = useTranslations("servicesPage");

  useEffect(() => {
    // Only evaluate dark/light nav theming on the home page — every other
    // route has a light hero, so the nav should always be in "light" mode
    // there. This mirrors the reference site, which only themes the nav on
    // index.html; other pages default to light UNLESS they mark their own
    // dark sections with one of the ids below — evaluated generically so a
    // new page with a dark hero (e.g. /products) doesn't need its own nav
    // logic, it just needs a matching id.
    const probeY = 56; // nav center — matches the reference's evalNavTheme
    // Every section with a dark (bg-ink) background the nav needs to theme
    // against as it scrolls past — home's hero, pinned pillars narrative and
    // Vision 2030; products' hero and signature-products narrative; about's
    // hero and vision/mission block; services' hero and dossier; and the
    // footer wordmark (checked separately below, route-agnostic).
    const DARK_SECTION_IDS = [
      "hero",
      "build",
      "vision",
      "signature",
      "vision-mission",
      "dossier",
    ];
    function evalTheme() {
      let dark = false;
      for (const id of DARK_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= probeY && r.bottom >= probeY) {
          dark = true;
          break;
        }
      }
      if (!dark) {
        const footer = document.querySelector("footer");
        if (footer) {
          const r = footer.getBoundingClientRect();
          // Same cross-the-probe-line test as the other dark sections. Only
          // fall back to "any part visible" once we're at the absolute
          // bottom of the page — that covers a footer short enough that its
          // top never reaches the probe line even at max scroll. Without the
          // atBottom gate this fired as soon as the footer's top edge merely
          // touched the bottom of the viewport, flipping the nav to dark mode
          // while it was still visually over the light section above it.
          const atBottom =
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 2;
          if (r.top <= probeY || (atBottom && r.top < window.innerHeight)) {
            dark = true;
          }
        }
      }
      setIsDark(dark);
    }

    evalTheme();
    window.addEventListener("scroll", evalTheme, { passive: true });
    window.addEventListener("resize", evalTheme);
    return () => {
      window.removeEventListener("scroll", evalTheme);
      window.removeEventListener("resize", evalTheme);
    };
  }, [pathname]);

  const serviceItems = SERVICES.map((service) => {
    const key = serviceTranslationKeys[service.id] || service.id;
    return {
      label: tServices(`${key}.title`),
      href: service.route,
      description: tServices(`${key}.description`),
    };
  });

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        !isDark &&
          "bg-sand/85 shadow-[0_1px_0_rgba(36,29,18,0.07)] backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
        {/* Logo mark + wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          aria-label={tNav("homeAriaLabel")}
        >
          <Image
            src="/brand/logo-mark.png"
            alt=""
            width={36}
            height={36}
            className="h-8 w-8 sm:h-9 sm:w-9"
            priority
          />
          <span
            className={cn(
              "font-display text-[1.45rem] font-extrabold tracking-tight transition-colors duration-500 sm:text-[1.6rem]",
              isDark ? "text-ink-foreground" : "text-foreground",
            )}
          >
            iibda<span className="text-brand-gold">e</span>i
          </span>
        </Link>

        {/* Desktop navigation */}
        <NavigationMenu className="hidden md:flex" viewport={false}>
          <NavigationMenuList className="gap-8 lg:gap-10">
            {/* Products — single direct link, no dropdown */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href="/products"
                  onClick={() =>
                    trackNavClick("Products", { source: "desktop" })
                  }
                  className={cn(
                    "text-[13px] tracking-wide transition-colors duration-300",
                    isDark
                      ? "text-ink-foreground/80 hover:text-ink-foreground"
                      : "text-foreground/70 hover:text-foreground",
                    pathname === "/products" &&
                      (isDark ? "text-ink-foreground" : "text-foreground"),
                  )}
                >
                  {tNav("products")}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* Services — keeps its dropdown */}
            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  "h-auto bg-transparent p-0 text-[13px] font-normal tracking-wide",
                  isDark
                    ? "text-ink-foreground/80 hover:bg-transparent hover:text-ink-foreground data-[state=open]:bg-transparent data-[state=open]:text-ink-foreground"
                    : "text-foreground/70 hover:bg-transparent hover:text-foreground data-[state=open]:bg-transparent data-[state=open]:text-foreground",
                )}
              >
                {tNav("services")}
              </NavigationMenuTrigger>
              <NavigationMenuContent className="!rounded-xl !border-border !bg-card !shadow-2xl">
                <ul className="grid w-[400px] grid-cols-1 gap-0 p-2 md:w-[520px] md:grid-cols-2">
                  {serviceItems.map((item) => (
                    <li key={item.label}>
                      <NavigationMenuLink asChild>
                        <Link
                          href={item.href}
                          onClick={() =>
                            trackNavClick(item.label, {
                              source: "desktop",
                              parent: "Services",
                            })
                          }
                          className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent/10"
                        >
                          <div className="text-sm font-medium text-foreground">
                            {item.label}
                          </div>
                          <p className="mt-1 line-clamp-2 text-xs leading-snug text-muted-foreground">
                            {item.description}
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* About — single link */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href="/about"
                  onClick={() => trackNavClick("About", { source: "desktop" })}
                  className={cn(
                    "text-[13px] tracking-wide transition-colors duration-300",
                    isDark
                      ? "text-ink-foreground/80 hover:text-ink-foreground"
                      : "text-foreground/70 hover:text-foreground",
                    pathname === "/about" &&
                      (isDark ? "text-ink-foreground" : "text-foreground"),
                  )}
                >
                  {tNav("about")}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* Careers — only when there is at least one active job */}
            {showCareers ? (
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/careers"
                    onClick={() =>
                      trackNavClick("Careers", { source: "desktop" })
                    }
                    className={cn(
                      "text-[13px] tracking-wide transition-colors duration-300",
                      isDark
                        ? "text-ink-foreground/80 hover:text-ink-foreground"
                        : "text-foreground/70 hover:text-foreground",
                      pathname === "/careers" &&
                        (isDark ? "text-ink-foreground" : "text-foreground"),
                    )}
                  >
                    {tNav("careers")}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ) : null}

            {/* Gallery — only when there are gallery events */}
            {showGallery ? (
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/gallery"
                    onClick={() =>
                      trackNavClick("Gallery", { source: "desktop" })
                    }
                    className={cn(
                      "text-[13px] tracking-wide transition-colors duration-300",
                      isDark
                        ? "text-ink-foreground/80 hover:text-ink-foreground"
                        : "text-foreground/70 hover:text-foreground",
                      pathname === "/gallery" &&
                        (isDark ? "text-ink-foreground" : "text-foreground"),
                    )}
                  >
                    {tNav("gallery")}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ) : null}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Desktop right cluster: language switcher + Contact pill */}
        <div className="hidden items-center gap-3 sm:flex">
          <LanguageSwitcher variant="desktop" dark={isDark} />
          <Link
            href="/contact"
            onClick={() => trackCTA("Get in touch", "navbar")}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] transition-colors duration-300",
              isDark
                ? "border-ink-foreground/30 text-ink-foreground hover:bg-ink-foreground hover:text-ink"
                : "border-brand-gold bg-brand-gold text-ink hover:bg-brand-gold/90",
            )}
          >
            {t("getInTouch")}
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>

        {/* Mobile menu trigger + full-screen sheet */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button
              className="-mr-2 inline-flex flex-col gap-[5px] p-2 md:hidden"
              aria-label={mobileOpen ? tNav("closeMenu") : tNav("openMenu")}
            >
              <span
                className={cn(
                  "block h-[2px] w-6",
                  isDark ? "bg-ink-foreground" : "bg-foreground",
                )}
              />
              <span
                className={cn(
                  "block h-[2px] w-6",
                  isDark ? "bg-ink-foreground" : "bg-foreground",
                )}
              />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="relative w-full border-none bg-ink p-0 text-ink-foreground sm:max-w-full"
          >
            <GrainOverlay />
            <SheetTitle className="sr-only">{tNav("home")}</SheetTitle>
            <div className="relative flex h-full flex-col px-6 pt-6">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/brand/logo-mark.png"
                  alt=""
                  width={36}
                  height={36}
                  className="h-8 w-8"
                />
                <span className="font-display text-2xl font-extrabold text-ink-foreground">
                  iibda<span className="text-brand-gold">e</span>i
                </span>
              </div>
              <nav className="mt-16 flex flex-col gap-1">
                {[
                  { href: "/", label: tNav("home") },
                  { href: "/products", label: tNav("products") },
                  { href: "/services", label: tNav("services") },
                  { href: "/about", label: tNav("about") },
                  ...(showCareers
                    ? [{ href: "/careers", label: tNav("careers") }]
                    : []),
                  ...(showGallery
                    ? [{ href: "/gallery", label: tNav("gallery") }]
                    : []),
                  { href: "/contact", label: tNav("contact") },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      trackNavClick(item.label, { source: "mobile" });
                      setMobileOpen(false);
                    }}
                    className="font-display border-b border-ink-foreground/15 py-4 text-[12vw] font-bold leading-[1.05] text-ink-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto mb-10 flex flex-col gap-4">
                <LanguageSwitcher variant="mobile" />
                <Link
                  href="/contact"
                  onClick={() => {
                    trackCTA("Get in touch", "navbar", { source: "mobile" });
                    setMobileOpen(false);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold px-6 py-4 font-medium text-ink"
                >
                  {t("getInTouch")}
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
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
