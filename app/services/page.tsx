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
      <section className="py-20 md:py-28">
        <div className="container-x space-y-8">
          {services.map((s, i) => (
            <article key={s.slug} className="grid overflow-hidden rounded-lg border border-line bg-white md:grid-cols-2">
              <div className={`relative aspect-[16/10] md:aspect-auto md:min-h-[340px] ${i % 2 ? "md:order-2" : ""}`}>
                <Img src={s.image} alt={s.title} className="absolute inset-0 h-full w-full" />
              </div>
              <div className="flex flex-col justify-center p-7 md:p-10 lg:p-12">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-md bg-accent-soft text-accent-dark"><Icon name={s.icon} /></span>
                  <span className="font-display text-sm font-bold text-concrete">0{i + 1} / 0{services.length}</span>
                </div>
                <h2 className="mt-5 font-display text-2xl font-extrabold text-navy-900 md:text-3xl">{s.title}</h2>
                <p className="mt-3 leading-relaxed text-muted">{s.short}</p>
                <ul className="mt-5 grid gap-x-6 gap-y-2 text-[0.95rem] sm:grid-cols-2">
                  {s.includes.slice(0, 4).map((x) => <li key={x} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" />{x}</li>)}
                </ul>
                <Link href={`/services/${s.slug}/`} className="btn btn-dark mt-7 self-start">View details <Arrow /></Link>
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
