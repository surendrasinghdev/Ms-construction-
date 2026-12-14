"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = [
  ".grid > *", "ol > li", ".eyebrow", "h2", "h3", "p", "ul", "details", "figure",
  "form", "iframe", ".btn", "[class*='aspect-']", "dl", "blockquote",
].map((s) => `main section ${s}`).join(",");

/**
 * Site-wide fade-in on scroll. Tags below-the-fold content inside <main> sections
 * (never nested, never already-visible content) and reveals it with a small stagger.
 */
export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const firstSection = document.querySelector("main > section:first-child, main > article > header");
    const tagged: HTMLElement[] = [];
    let onScroll: (() => void) | null = null;

    const timer = setTimeout(() => {
      const fold = innerHeight * 0.95;
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (firstSection?.contains(el)) return;
        if (el.parentElement?.closest(".reveal")) return; // parent already animates
        if (el.querySelector(".reveal")) return;
        if (el.getBoundingClientRect().top < fold) return; // already on screen: don't hide it
        const cs = getComputedStyle(el);
        if (cs.position === "absolute" || cs.position === "fixed" || cs.transform !== "none" || cs.display === "none") return;
        el.classList.add("reveal");
        tagged.push(el);
      });

      const show = (el: HTMLElement, i: number) => {
          if (!el.classList.contains("reveal") || el.classList.contains("reveal-in")) return;
          io.unobserve(el);
          el.style.transitionDelay = `${Math.min(i++ * 90, 450)}ms`;
          el.classList.add("reveal-in");
          const cleanup = (ev?: Event) => {
            if (ev && ev.target !== el) return;
            el.classList.remove("reveal", "reveal-in");
            el.style.transitionDelay = "";
            el.removeEventListener("transitionend", cleanup);
          };
          el.addEventListener("transitionend", cleanup);
          setTimeout(cleanup, 1600); // safety net
      };
      const io = new IntersectionObserver((entries) => {
        let i = 0;
        entries.forEach((e) => { if (e.isIntersecting) show(e.target as HTMLElement, i++); });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
      // Fast flick scrolls can skip an element entirely; reveal anything already scrolled past.
      let raf = 0;
      onScroll = () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          let i = 0;
          tagged.forEach((el) => { if (el.getBoundingClientRect().top < innerHeight * 0.9) show(el, i++); });
        });
      };
      addEventListener("scroll", onScroll, { passive: true });
      tagged.forEach((el) => io.observe(el));
      (window as unknown as { __revealIO?: IntersectionObserver }).__revealIO = io;
    }, 60);

    return () => {
      clearTimeout(timer);
      if (onScroll) removeEventListener("scroll", onScroll);
      (window as unknown as { __revealIO?: IntersectionObserver }).__revealIO?.disconnect();
      tagged.forEach((el) => { el.classList.remove("reveal", "reveal-in"); el.style.transitionDelay = ""; });
    };
  }, [pathname]);
  return null;
}
