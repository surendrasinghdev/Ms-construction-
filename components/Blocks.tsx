import Link from "next/link";
import { Img } from "./Img";
import { Arrow, Phone, WhatsApp } from "./Icon";
import { site } from "@/lib/site";

export function PageHero({ eyebrow, title, text, image, crumbs }: { eyebrow: string; title: string; text?: string; image: string[]; crumbs: { label: string; href?: string }[] }) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <Img src={image} alt="" className="absolute inset-0 h-full w-full opacity-30" priority />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/40" />
      <div className="container-x relative pb-16 pt-8 md:pb-32 md:pt-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/60">
          {crumbs.map((c, i) => (
            <span key={c.label}>
              {c.href ? <Link href={c.href} className="-my-2 inline-block py-2 hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}
              {i < crumbs.length - 1 && <span className="mx-2">/</span>}
            </span>
          ))}
        </nav>
        <span className="eyebrow light">{eyebrow}</span>
        <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-white/75">{text}</p>}
      </div>
    </section>
  );
}

export function CTABand() {
  return (
    <section className="bg-accent">
      <div className="container-x flex flex-col items-start justify-between gap-5 py-8 md:gap-8 md:py-14 md:flex-row md:items-center">
        <div className="max-w-2xl text-white">
          <h2 className="font-display text-2xl font-extrabold leading-tight md:text-4xl">Planning to build or renovate?</h2>
          <p className="mt-3 text-base md:text-lg text-white/90">Free site visit anywhere in Noida & Greater Noida. Get a written estimate within 3 working days.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={`tel:+91${site.contacts[0].phone}`} className="btn bg-white text-navy-900 hover:bg-paper"><Phone /> {site.contacts[0].phone}</a>
          <Link href="/contact/" className="btn btn-dark">Book a site visit <Arrow /></Link>
        </div>
      </div>
    </section>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello M S Construction, I'd like to discuss a project.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-20 right-4 z-40 md:bottom-6 md:right-6 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
    >
      <WhatsApp className="h-7 w-7" />
    </a>
  );
}

export function SectionHead({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-4 font-display text-2xl font-extrabold leading-[1.12] tracking-tight text-navy-900 md:text-[2.6rem]">{title}</h2>
      {text && <p className="mt-4 text-base md:text-lg leading-relaxed text-muted">{text}</p>}
    </div>
  );
}
