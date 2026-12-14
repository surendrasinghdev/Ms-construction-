import type { Metadata } from "next";
import Link from "next/link";
import { IMG, services } from "@/lib/site";
import { Img } from "@/components/Img";
import { Arrow, Icon } from "@/components/Icon";
import { CTABand, PageHero } from "@/components/Blocks";
import { Brands, CalculatorSection, Highlights, ManpowerBlock, Marquee, Packages, WhyUs } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Services",
  description: "Civil & structural works, residential and commercial construction, manpower supply, plumbing and renovation in Noida & NCR.",
};

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Our services" title="Everything a site needs, under one contract" text="Civil work, skilled labour and plumbing - handled by one accountable team instead of five separate vendors." image={IMG.building} crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]} />
      <Highlights />
      <section className="py-12 md:py-28">
        <div className="container-x grid grid-cols-2 gap-3 md:block md:space-y-8">
          {services.map((s, i) => (
            <article key={s.slug} className="grid overflow-hidden rounded-lg border border-line bg-white md:grid-cols-2">
              <div className={`relative aspect-[4/3] md:aspect-auto md:min-h-[340px] ${i % 2 ? "md:order-2" : ""}`}>
                <Img src={s.image} alt={s.title} className="absolute inset-0 h-full w-full" />
              </div>
              <div className="flex flex-col justify-center p-3 md:p-10 lg:p-12">
                <div className="hidden items-center gap-4 md:flex">
                  <span className="grid h-12 w-12 place-items-center rounded-md bg-accent-soft text-accent-dark"><Icon name={s.icon} /></span>
                  <span className="font-display text-sm font-bold text-concrete">0{i + 1} / 0{services.length}</span>
                </div>
                <h2 className="font-display text-sm font-extrabold leading-snug text-navy-900 md:mt-5 md:text-3xl">{s.title}</h2>
                <p className="mt-3 hidden leading-relaxed text-muted md:block">{s.short}</p>
                <ul className="mt-5 hidden md:grid gap-x-6 gap-y-2 text-[0.95rem] sm:grid-cols-2">
                  {s.includes.slice(0, 4).map((x) => <li key={x} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" />{x}</li>)}
                </ul>
                <Link href={`/services/${s.slug}/`} className="mt-1 inline-flex items-center gap-1 self-start py-2 text-xs font-bold text-accent-dark md:hidden">Details <Arrow className="h-3.5 w-3.5" /></Link>
                <Link href={`/services/${s.slug}/`} className="btn btn-dark mt-7 hidden self-start md:inline-flex">View details <Arrow /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Marquee />
      <WhyUs />
      <Packages />
      <CalculatorSection />
      <ManpowerBlock />
      <Brands />
      <CTABand />
    </>
  );
}
