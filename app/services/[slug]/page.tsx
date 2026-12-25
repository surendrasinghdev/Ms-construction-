import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, site } from "@/lib/site";
import { Img } from "@/components/Img";
import { Arrow, Check, Icon, Phone, WhatsApp } from "@/components/Icon";
import { CTABand, PageHero, SectionHead } from "@/components/Blocks";
import { Brands, CalculatorSection, Marquee, StatsBand, WhyUs } from "@/components/Sections";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { Gallery } from "@/components/Gallery";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: `${s.title} in Noida`, description: s.short } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  return (
    <>
      <PageHero eyebrow="Service" title={s.title} text={s.short} image={s.image} crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: s.title }]} />
      <section className="py-10 md:py-24">
        <div className="container-x grid gap-8 lg:gap-12 lg:grid-cols-[1fr_340px]">
          <div>
            <p className="font-display text-lg font-bold leading-snug text-navy-900 md:text-[1.7rem]">{s.intro}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted md:mt-5 md:text-lg">{s.body}</p>
            <div className="mt-5 md:mt-10 aspect-[16/9] overflow-hidden rounded-lg"><Img src={s.image} alt={s.title} className="h-full w-full" /></div>

            <h2 className="mt-7 md:mt-14 font-display text-xl font-extrabold text-navy-900 md:text-3xl">What's included</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 md:mt-6 md:gap-3">
              {s.includes.map((x) => (
                <li key={x} className="flex items-start gap-2 rounded-md border border-line bg-white p-2.5 md:gap-3 md:p-4">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-white md:h-6 md:w-6"><Check className="h-3 w-3 md:h-3.5 md:w-3.5" /></span>
                  <span className="text-xs font-medium leading-snug text-ink md:text-base">{x}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-7 md:mt-14 font-display text-xl font-extrabold text-navy-900 md:text-3xl">How we deliver</h2>
            <ol className="mt-4 grid grid-cols-2 gap-2 md:mt-6 md:gap-4">
              {["Free site visit & requirement discussion", "Written estimate with BOQ & timeline", "Work starts with a dedicated supervisor", "Weekly photo updates & quality checks", "Final inspection, snag closure & handover", "After-handover support"].map((x, i) => (
                <li key={x} className="flex items-center gap-2 rounded-md bg-navy-900 p-2.5 text-white md:gap-4 md:p-4">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent font-display text-sm font-extrabold md:h-10 md:w-10 md:text-base">{i + 1}</span>
                  <span className="text-xs font-medium leading-snug md:text-base">{x}</span>
                </li>
              ))}
            </ol>

            <div className="mt-7 grid grid-cols-3 gap-2 md:mt-14 md:gap-4">
              {[["14+", "Years experience"], ["180+", "Projects done"], ["120+", "Skilled workers"]].map(([a, b]) => (
                <div key={b} className="rounded-lg border-l-4 border-accent bg-white p-3 md:p-5">
                  <p className="font-display text-xl md:text-3xl font-extrabold text-navy-900">{a}</p>
                  <p className="text-xs leading-tight text-muted md:text-sm">{b}</p>
                </div>
              ))}
            </div>

            <h2 className="mt-7 md:mt-14 font-display text-xl font-extrabold text-navy-900 md:text-3xl">Who it's for</h2>
            <div className="mt-4 flex flex-wrap gap-2 md:mt-6 md:gap-3">
              {s.idealFor.map((x) => <span key={x} className="rounded-full bg-navy-100 px-3 py-1.5 text-xs md:px-4 md:py-2 md:text-sm font-medium text-navy-900">{x}</span>)}
            </div>

            <h2 className="mt-7 md:mt-14 font-display text-xl font-extrabold text-navy-900 md:text-3xl">Common questions</h2>
            <div className="mt-3 divide-y md:mt-6 divide-line border-y border-line">
              {s.faqs.map((f) => (
                <details key={f.q} className="group py-3.5 md:py-5" open>
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-sm md:text-lg font-semibold text-navy-900">
                    {f.q}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-accent transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-muted md:mt-3 md:text-base">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <aside className="space-y-4 md:space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-lg bg-navy-900 p-5 md:p-7 text-white">
              <h3 className="font-display text-xl font-bold">Discuss your project</h3>
              <p className="mt-2 text-white/70">Call or WhatsApp - we usually reply within the hour during working hours.</p>
              <div className="mt-5 space-y-3">
                {site.contacts.map((c) => (
                  <a key={c.phone} href={`tel:+91${c.phone}`} className="flex items-center gap-3 rounded-md bg-white/10 p-3 hover:bg-white/15">
                    <Phone className="h-5 w-5 text-accent" /><span><span className="block text-xs text-white/60">{c.name}</span>+91 {c.phone}</span>
                  </a>
                ))}
                <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello, I need help with ${s.title}.`)}`} target="_blank" rel="noopener noreferrer" className="btn w-full bg-[#128043] text-white hover:bg-[#0d6b37]"><WhatsApp /> WhatsApp us</a>
              </div>
            </div>
            <div className="rounded-lg border border-line bg-white p-4 md:p-6">
              <h3 className="font-display font-bold text-navy-900">Other services</h3>
              <ul className="mt-2 grid grid-cols-2 gap-1 md:mt-4 md:block md:space-y-1">
                {services.filter((x) => x.slug !== s.slug).map((x) => (
                  <li key={x.slug}>
                    <Link href={`/services/${x.slug}/`} className="flex items-center gap-2 rounded-md px-1.5 py-3 text-xs text-ink md:gap-3 md:px-2 md:py-2.5 md:text-base hover:bg-paper hover:text-accent-dark">
                      <Icon name={x.icon} className="h-4 w-4 shrink-0 text-accent md:h-5 md:w-5" /> {x.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/contact/" className="btn btn-primary w-full">Request a quote <Arrow /></Link>
          </aside>
        </div>
      </section>
      <Marquee />
      {(s.slug === "residential-construction" || s.slug === "civil-structural-works") && <CalculatorSection />}
      <WhyUs />
      <section className="py-12 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Work gallery" title={`${s.title} - from our sites`} center />
          <div className="mt-8 md:mt-12"><Gallery count={9} /></div>
        </div>
      </section>
      <StatsBand />
      <section className="bg-sand/60 py-12 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Client feedback" title="Clients who trusted us" center />
          <div className="mt-8 md:mt-12"><TestimonialSlider /></div>
        </div>
      </section>
      <Brands />
      <CTABand />
    </>
  );
}
