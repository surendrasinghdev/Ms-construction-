"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, services, site } from "@/lib/site";
import { Logo } from "./Logo";
import { Arrow, Icon, Phone, Pin, WhatsApp } from "./Icon";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropRef = useRef<HTMLLIElement>(null);

  const fromMenu = useRef(false);
  useEffect(() => {
    setMenu(false); setDrop(false);
    if (fromMenu.current) {
      fromMenu.current = false;
      requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" }));
    }
  }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const headerRef = useRef<HTMLElement>(null);
  const [menuTop, setMenuTop] = useState(72);
  useEffect(() => {
    // Lock page scroll on <html> (not <body>) so the sticky header keeps working.
    const root = document.documentElement;
    if (menu) {
      setMenuTop(Math.max(0, headerRef.current?.getBoundingClientRect().bottom ?? 72));
      root.style.overflow = "hidden";
    } else {
      root.style.overflow = "";
    }
    return () => { root.style.overflow = ""; };
  }, [menu]);
  useEffect(() => {
    const close = (e: MouseEvent) => { if (!dropRef.current?.contains(e.target as Node)) setDrop(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setDrop(false); setMenu(false); } };
    document.addEventListener("click", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("click", close); document.removeEventListener("keydown", esc); };
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")));

  return (
    <>
      <div className="bg-accent text-center text-[0.8rem] font-medium text-white">
        <div className="container-x py-2">
          <span className="font-bold uppercase tracking-wide">Free site visit & estimate</span>
          <span className="hidden sm:inline"> - book this month and get a free waterproofing inspection.</span>{" "}
          <a href={`tel:+91${site.contacts[0].phone}`} className="-my-2.5 inline-block py-2.5 font-bold underline underline-offset-2">Call {site.contacts[0].phone}</a>
        </div>
      </div>
      <div className="hidden bg-navy-950 text-[0.8rem] text-white/75 lg:block">
        <div className="container-x flex h-10 items-center justify-between">
          <span className="flex items-center gap-2"><Pin className="h-4 w-4 text-accent-light" />{site.address.line1}, Noida, UP {site.address.line3.slice(-6)}</span>
          <span className="flex items-center gap-6">
            <span>GSTIN: <span className="font-medium text-white">{site.gstin}</span></span>
            {site.contacts.map((c) => (
              <a key={c.phone} href={`tel:+91${c.phone}`} className="flex items-center gap-1.5 hover:text-white">
                <Phone className="h-3.5 w-3.5 text-accent-light" /> {c.name}: {c.phone.replace(/(\d{5})(\d{5})/, "$1 $2")}
              </a>
            ))}
          </span>
        </div>
      </div>

      <header ref={headerRef} className={`sticky top-0 z-50 border-b bg-white transition-shadow ${scrolled ? "border-line shadow-[0_6px_24px_-12px_rgba(15,42,68,.25)]" : "border-transparent"}`}>
        <div className="container-x flex h-[72px] items-center justify-between lg:h-20">
          <Link href="/" aria-label="M S Construction - home"><Logo /></Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) =>
                item.children ? (
                  <li key={item.label} ref={dropRef} className="relative" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
                    <button
                      type="button"
                      aria-expanded={drop}
                      aria-haspopup="true"
                      onClick={() => setDrop((d) => !d)}
                      className={`flex items-center gap-1 rounded px-4 py-2.5 text-[0.95rem] font-medium transition-colors hover:text-accent-dark ${isActive(item.href) ? "text-accent-dark" : "text-ink"}`}
                    >
                      {item.label} <Chevron open={drop} />
                    </button>
                    <div className={`absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3 transition-all ${drop ? "visible opacity-100" : "invisible -translate-y-1 opacity-0"}`}>
                      <div className="grid grid-cols-2 gap-1 rounded-lg border border-line bg-white p-3 shadow-xl">
                        {item.children.map((c) => (
                          <Link key={c.href} href={c.href} className="rounded-md px-3 py-3 text-[0.92rem] font-medium text-ink hover:bg-paper hover:text-accent-dark">
                            {c.label}
                          </Link>
                        ))}
                        <Link href="/services/" className="col-span-2 mt-1 rounded-md bg-navy-900 px-3 py-3 text-center text-sm font-semibold text-white hover:bg-navy-800">
                          View all services →
                        </Link>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link href={item.href} className={`rounded px-4 py-2.5 text-[0.95rem] font-medium transition-colors hover:text-accent-dark ${isActive(item.href) ? "text-accent-dark" : "text-ink"}`}>
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={`tel:+91${site.contacts[0].phone}`} className="btn btn-primary hidden !min-h-11 sm:inline-flex">
              <Phone /> Call Now
            </a>
            <a href={`tel:+91${site.contacts[0].phone}`} aria-label="Call now" className="grid h-11 w-11 place-items-center rounded-full bg-accent text-white sm:hidden"><Phone className="h-5 w-5" /></a>
            <button
              type="button"
              onClick={() => setMenu((m) => !m)}
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              className={`group relative grid h-11 w-11 place-items-center rounded-full transition-colors duration-300 lg:hidden ${menu ? "bg-accent" : "bg-navy-900 active:bg-navy-800"}`}
            >
              <span className="relative block h-3.5 w-5" aria-hidden="true">
                <span className={`absolute right-0 top-0 h-[2px] rounded-full bg-white transition-all duration-300 ease-out ${menu ? "top-1/2 w-5 -translate-y-1/2 rotate-45" : "w-5"}`} />
                <span className={`absolute right-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-white transition-all duration-300 ease-out ${menu ? "w-0 opacity-0" : "w-3"}`} />
                <span className={`absolute bottom-0 right-0 h-[2px] rounded-full bg-white transition-all duration-300 ease-out ${menu ? "bottom-1/2 w-5 translate-y-1/2 -rotate-45" : "w-4"}`} />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile / tablet menu */}
        <div
          style={{ top: menuTop }}
          className={`fixed inset-x-0 bottom-0 z-50 overflow-y-auto overscroll-contain bg-navy-950 text-white transition-[clip-path,visibility] duration-500 ease-[cubic-bezier(.7,0,.2,1)] lg:hidden ${menu ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]"}`}
        >
          <div className="grid-lines pointer-events-none absolute inset-0" />
          <nav aria-label="Mobile" className="container-x relative pb-32 pt-6" onClickCapture={(e) => { if ((e.target as HTMLElement).closest("a")) { document.documentElement.style.overflow = ""; fromMenu.current = true; } }}>
            <p className={`text-xs font-bold uppercase tracking-[0.2em] text-white/40 transition-all duration-500 ${menu ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>Menu</p>
            <ul className="mt-3">
              {nav.map((item, i) => {
                const anim = `transition-all duration-500 ease-out ${menu ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`;
                const delay = { transitionDelay: menu ? `${120 + i * 55}ms` : "0ms" };
                const num = <span className="w-7 font-display text-xs font-bold text-accent-light">0{i + 1}</span>;
                return item.children ? (
                  <li key={item.label} className={`border-b border-white/10 ${anim}`} style={delay}>
                    <button type="button" onClick={() => setMobileServices((s) => !s)} aria-expanded={mobileServices}
                      className={`flex w-full items-center py-4 text-left font-display text-[1.7rem] font-bold tracking-tight ${isActive(item.href) || mobileServices ? "text-accent-light" : "text-white"}`}>
                      {num}<span className="flex-1">{item.label}</span>
                      <span className={`grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white transition-transform duration-300 ${mobileServices ? "rotate-45 border-accent bg-accent" : ""}`}>
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                      </span>
                    </button>
                    <div className={`grid transition-all duration-500 ease-out ${mobileServices ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <div className="overflow-hidden">
                        <div className="grid grid-cols-2 gap-2 pl-7">
                          {services.map((sv) => (
                            <Link key={sv.slug} href={`/services/${sv.slug}/`} className="flex flex-col gap-2 rounded-lg bg-white/5 p-3 ring-1 ring-white/10 transition-colors active:bg-white/10">
                              <Icon name={sv.icon} className="h-5 w-5 text-accent-light" />
                              <span className="text-sm font-medium leading-snug text-white/90">{sv.title}</span>
                            </Link>
                          ))}
                        </div>
                        <Link href="/services/" className="ml-7 mt-3 inline-flex items-center gap-2 text-sm font-semibold text-accent-light">View all services <Arrow /></Link>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.label} className={`border-b border-white/10 ${anim}`} style={delay}>
                    <Link href={item.href} className={`group flex items-center py-4 font-display text-[1.7rem] font-bold tracking-tight ${isActive(item.href) ? "text-accent-light" : "text-white"}`}>
                      {num}<span className="flex-1">{item.label}</span>
                      <Arrow className="h-5 w-5 -translate-x-2 text-white/30 transition-all group-active:translate-x-0 group-active:text-accent-light" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className={`mt-8 transition-all duration-500 ease-out ${menu ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`} style={{ transitionDelay: menu ? "480ms" : "0ms" }}>
              <Link href="/contact/" className="btn btn-primary w-full !min-h-14 text-base">Get a free site visit <Arrow /></Link>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {site.contacts.map((c) => (
                  <a key={c.phone} href={`tel:+91${c.phone}`} className="rounded-lg bg-white/5 p-4 ring-1 ring-white/10 active:bg-white/10">
                    <Phone className="h-5 w-5 text-accent-light" />
                    <span className="mt-2 block text-xs text-white/50">{c.name}</span>
                    <span className="block font-semibold">{c.phone}</span>
                  </a>
                ))}
              </div>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-[#128043] p-3.5 font-semibold text-white">
                <WhatsApp className="h-5 w-5" /> Chat on WhatsApp
              </a>
              <div className="mt-8 flex items-start gap-3 border-t border-white/10 pt-6 text-sm text-white/55">
                <Pin className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                <span>{site.address.line1}, {site.address.line2}, {site.address.line3}<br />{site.hours}</span>
              </div>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
