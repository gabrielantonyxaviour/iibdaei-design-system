"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Product photography with a graceful fallback. Product images live in the
 * database (CDN URLs) rather than as static assets — if `src` is empty, or
 * fails to load (e.g. DB unreachable, broken CDN link), shows a styled
 * placeholder with the model number instead of a broken-image icon.
 */
export function ProductImage({
  src,
  alt,
  model,
  className,
}: {
  src: string | null | undefined;
  alt: string;
  model: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-sand to-border/40",
          className,
        )}
      >
        <span className="font-display text-[13px] uppercase tracking-[0.16em] text-muted-foreground">
          {model}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className={cn("object-contain", className)}
      sizes="(max-width: 1024px) 90vw, 45vw"
      onError={() => setFailed(true)}
    />
  );
}
