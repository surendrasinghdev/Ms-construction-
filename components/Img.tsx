"use client";
import { useState } from "react";

type Props = { src: string[]; alt: string; className?: string; priority?: boolean };

/** Plain <img> with fallback chain — works on any static host. */
export function Img({ src, alt, className = "", priority = false }: Props) {
  const [i, setI] = useState(0);
  if (i >= src.length) {
    return <div role="img" aria-label={alt} className={`hatch ${className}`} />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src[i]}
      alt={alt}
      className={`object-cover ${className}`}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setI((n) => n + 1)}
    />
  );
}
