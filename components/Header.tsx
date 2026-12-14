"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";
import { Phone, Pin } from "./Icon";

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
          <a href={`tel:+91${site.contacts[0].phone}`} className="font-bold underline underline-offset-2">Call {site.contacts[0].phone}</a>
        </div>
      </div>
      <div className="hidden bg-navy-950 text-[0.8rem] text-white/75 lg:block">
        <div className="container-x flex h-10 items-center justify-between">
          <span className="flex items-center gap-2"><Pin className="h-4 w-4 text-accent" />{site.address.line1}, Noida, UP {site.address.line3.slice(-6)}</span>
          <span className="flex items-center gap-6">
            <span>GSTIN: <span className="font-medium text-white">{site.gstin}</span></span>
            {site.contacts.map((c) => (
              <a key={c.phone} href={`tel:+91${c.phone}`} className="flex items-center gap-1.5 hover:text-white">
                <Phone className="h-3.5 w-3.5 text-accent" /> {c.name}: {c.phone.replace(/(\d{5})(\d{5})/, "$1 $2")}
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
            <a href={`tel:+91${site.contacts[0].phone}`} aria-label="Call now" className="grid h-11 w-11 place-items-center rounded-md bg-accent text-white sm:hidden"><Phone className="h-5 w-5" /></a>
            <button
              type="button"
              onClick={() => setMenu((m) => !m)}
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              className="grid h-11 w-11 place-items-center rounded-md border border-line text-navy-900 lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {menu ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile / tablet menu */}
        <div style={{ top: menuTop }} className={`fixed inset-x-0 bottom-0 z-50 overflow-y-auto overscroll-contain pb-24 bg-white transition-all lg:hidden ${menu ? "visible opacity-100" : "invisible opacity-0"}`}>
          <nav aria-label="Mobile" className="container-x py-4" onClickCapture={(e) => { if ((e.target as HTMLElement).closest("a")) { document.documentElement.style.overflow = ""; fromMenu.current = true; } }}>
            <ul className="divide-y divide-line">
              {nav.map((item) =>
                item.children ? (
                  <li key={item.label}>
                    <button type="button" onClick={() => setMobileServices((s) => !s)} aria-expanded={mobileServices} className="flex w-full items-center justify-between py-4 text-lg font-semibold text-navy-900">
                      {item.label} <Chevron open={mobileServices} />
                    </button>
                    <div className={`grid transition-all ${mobileServices ? "grid-rows-[1fr] pb-3" : "grid-rows-[0fr]"}`}>
                      <ul className="overflow-hidden">
                        <li><Link href="/services/" className="block py-2.5 pl-4 font-medium text-accent-dark">All services</Link></li>
                        {item.children.map((c) => (
                          <li key={c.href}><Link href={c.href} className="block border-l-2 border-line py-2.5 pl-4 text-muted hover:border-accent hover:text-ink">{c.label}</Link></li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link href={item.href} className={`block py-4 text-lg font-semibold ${isActive(item.href) ? "text-accent-dark" : "text-navy-900"}`}>{item.label}</Link>
                  </li>
                )
              )}
            </ul>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {site.contacts.map((c) => (
                <a key={c.phone} href={`tel:+91${c.phone}`} className="flex items-center gap-3 rounded-lg border border-line p-4">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-accent-soft text-accent-dark"><Phone /></span>
                  <span><span className="block text-sm text-muted">{c.name}</span><span className="font-semibold text-navy-900">+91 {c.phone}</span></span>
                </a>
              ))}
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
