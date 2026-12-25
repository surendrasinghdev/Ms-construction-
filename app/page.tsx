import Link from "next/link";
import { IMG, WORK, services, site } from "@/lib/site";
import { posts, formatDate } from "@/lib/posts";
import { Img } from "@/components/Img";
import { Arrow, Check, Icon, Phone } from "@/components/Icon";
import { CTABand, SectionHead } from "@/components/Blocks";
import { HeroSlider } from "@/components/HeroSlider";
import { ProjectGrid } from "@/components/ProjectGrid";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { Gallery } from "@/components/Gallery";
import { Areas, Brands, CalculatorSection, Highlights, ManpowerBlock, Marquee, Packages, StatsBand, WhyUs } from "@/components/Sections";

const process = [
  { t: "Site visit", d: "We visit the plot, understand your requirement and take measurements. Free within Noida & Greater Noida.", icon: "M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" },
  { t: "Estimate & BOQ", d: "Written estimate with item-wise quantities, brands and a realistic timeline. No one-line quotes.", icon: "M9 4h6l1 2h3v15H5V6h3zM9 11h6M9 15h4" },
  { t: "Agreement", d: "Clear contract with scope, payment stages, timeline and material specifications signed by both sides.", icon: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h4" },
  { t: "Construction", d: "Dedicated supervisor on site. Quality checks before every pour and weekly photo updates on WhatsApp.", icon: "M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6" },
  { t: "Quality check", d: "Joint inspection with you and your engineer. Snag list made and closed before handover.", icon: "M20 6 9 17l-5-5" },
  { t: "Handover", d: "Keys, plumbing layout photos, warranty documents and after-handover support.", icon: "M15 7a4 4 0 1 1-3.9 5H3v3h3v3h3v-3h2.1A4 4 0 0 1 15 7z" },
];

const faqs = [
  { q: "Which areas do you work in?", a: "Noida, Greater Noida, Greater Noida West, Ghaziabad, East Delhi and nearby NCR locations. Manpower can be supplied across NCR." },
  { q: "Do you take small jobs as well?", a: "Yes. Plumbing repairs, bathroom renovations, waterproofing and small civil jobs are a big part of our everyday work." },
  { q: "How do payments work?", a: "For construction we follow stage-wise payments linked to completed work. Manpower is billed weekly or monthly with attendance sheets. GST invoices are provided." },
  { q: "Can I see your ongoing sites?", a: "Of course. Call Madhav Singh and we will arrange a visit to a running site near you." },
  { q: "Do you help with Noida Authority map approval?", a: "We coordinate with your architect for drawings and approvals, and we build strictly as per the sanctioned map." },
  { q: "Can I buy the material myself?", a: "Yes. Many owners prefer a labour-only contract and buy cement, steel and tiles themselves. We guide you on quantity and brands." },
];

export default function Home() {
  return (
    <>
      <HeroSlider />
      <Highlights />

      {/* ABOUT */}
      <section className="py-12 md:py-28">
        <div className="container-x grid items-center gap-8 lg:gap-14 lg:grid-cols-2">
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg sm:hidden">
            <Img src={IMG.workers} alt="Site supervisor checking work" className="h-full w-full" />
            <div className="absolute bottom-3 left-3 rounded-md bg-navy-900/90 px-3 py-2 text-white">
              <p className="font-display text-xl font-extrabold leading-none text-accent-light">{new Date().getFullYear() - site.established}+ yrs</p>
              <p className="text-xs text-white/75">in Noida & NCR</p>
            </div>
          </div>
          <div className="relative hidden grid-cols-5 gap-4 sm:grid">
            <div className="col-span-3 aspect-[3/4] overflow-hidden rounded-lg">
              <Img src={IMG.workers} alt="Site supervisor checking work" className="h-full w-full" />
            </div>
            <div className="col-span-2 flex flex-col gap-4 pt-12">
              <div className="aspect-square overflow-hidden rounded-lg"><Img src={IMG.blueprint} alt="Construction drawings on site" className="h-full w-full" /></div>
              <div className="rounded-lg bg-navy-900 p-5 text-white">
                <p className="font-display text-3xl md:text-4xl font-extrabold text-accent-light">{new Date().getFullYear() - site.established}+</p>
                <p className="mt-1 text-sm text-white/70">years of work in Noida & NCR</p>
              </div>
            </div>
            <div className="absolute -left-2 bottom-6 hidden rotate-[-4deg] rounded-md bg-accent px-4 py-3 text-white shadow-xl sm:block">
              <p className="text-xs font-bold uppercase tracking-wider">GST Registered</p>
              <p className="font-display text-sm font-bold">{site.gstin}</p>
            </div>
          </div>
          <div>
            <SectionHead eyebrow="About M S Construction" title="A local contractor you can actually reach on the phone" />
            <p className="mt-4 text-[0.95rem] md:mt-5 md:text-lg leading-relaxed text-muted">
              M S Construction started as a small civil and plumbing team in Noida and has grown into a full contracting firm with its own masons,
              shuttering carpenters, bar benders and plumbers. Most of our work still comes the old way - from people whose houses we built
              recommending us to their neighbours.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2.5 md:mt-7 md:gap-3">
              {["Own workforce, not sub-contracted", "Supervisor on every site", "Transparent BOQ & billing", "Work to engineer's drawings", "Branded, ISI-marked material", "Clean & safe site every day"].map((t) => (
                <li key={t} className="flex items-start gap-2 text-[0.8rem] font-medium leading-snug text-navy-900 md:gap-3 md:text-base"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-white md:h-6 md:w-6"><Check className="h-3 w-3 md:h-3.5 md:w-3.5" /></span>{t}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-5 md:mt-9 md:gap-6 md:pt-7">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={WORK.owner} alt="Madhav Singh" className="h-12 w-12 rounded-full object-cover ring-2 ring-white shadow" loading="lazy" />
                <div>
                  <p className="font-display text-base md:text-lg font-bold text-navy-900">Madhav Singh</p>
                  <p className="text-sm text-muted">Proprietor, M S Construction</p>
                </div>
              </div>
              <Link href="/about/" className="btn btn-dark sm:ml-auto">Our story <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* SERVICES */}
      <section className="py-12 md:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead eyebrow="What we do" title="One contractor for structure, manpower and plumbing" />
            <Link href="/services/" className="inline-flex items-center gap-2 font-semibold text-accent-dark hover:gap-3">All services <Arrow /></Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 md:mt-12 lg:grid-cols-3">
            {services.map((s, i) => (
              <Link key={s.slug} href={`/services/${s.slug}/`} className="group overflow-hidden rounded-lg border border-line bg-white transition-shadow hover:shadow-xl">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Img src={s.image} alt={s.title} className="h-full w-full transition-transform duration-700 group-hover:scale-110" />
                  <span aria-hidden="true" className="absolute right-2 top-1 font-display text-xl font-extrabold text-white/80 drop-shadow sm:right-4 sm:top-4 md:text-4xl">0{i + 1}</span>
                </div>
                <div className="relative p-3 pt-7 sm:p-5 sm:pt-10 md:p-7 md:pt-10">
                  <span className="absolute -top-5 left-3 grid h-10 w-10 place-items-center rounded-md bg-accent text-white shadow-lg transition-colors group-hover:bg-navy-900 sm:-top-8 sm:left-7 sm:h-16 sm:w-16">
                    <Icon name={s.icon} className="h-5 w-5 sm:h-8 sm:w-8" />
                  </span>
                  <h3 className="font-display text-[0.9rem] font-bold leading-snug text-navy-900 sm:text-xl">{s.title}</h3>
                  <p className="mt-3 hidden leading-relaxed text-muted sm:block">{s.short}</p>
                  <ul className="mt-4 hidden space-y-1.5 text-sm text-ink sm:block">
                    {s.includes.slice(0, 3).map((x) => <li key={x} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-accent" />{x}</li>)}
                  </ul>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-dark group-hover:gap-3 sm:mt-6 sm:gap-2 sm:text-sm">Read more <Arrow /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WhyUs />
      <StatsBand />
      <Packages />
      <CalculatorSection />

      {/* PROCESS */}
      <section className="py-12 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="How we work" title="6 simple steps - from first visit to handover" center />
          <ol className="mt-6 grid grid-cols-2 gap-3 md:mt-14 md:gap-6 lg:grid-cols-3">
            {process.map((p, i) => (
              <li key={p.t} className="group relative overflow-hidden rounded-lg border border-line bg-white p-3.5 transition-colors hover:border-accent md:p-7">
                <span aria-hidden="true" className="absolute -right-1 -top-2 font-display text-5xl font-extrabold md:-right-2 md:-top-4 md:text-8xl text-sand transition-colors group-hover:text-accent-soft">0{i + 1}</span>
                <span className="relative grid h-9 w-9 place-items-center rounded-full bg-navy-900 text-white md:h-14 md:w-14">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 md:h-6 md:w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={p.icon} /></svg>
                </span>
                <h3 className="relative mt-3 font-display text-sm font-bold leading-snug text-navy-900 md:mt-5 md:text-xl"><span className="block text-xs font-bold uppercase tracking-wider text-accent-dark md:inline md:text-xl md:normal-case md:tracking-normal md:text-navy-900">Step {i + 1}<span className="hidden md:inline">: </span></span>{p.t}</h3>
                <p className="relative mt-1.5 text-[0.78rem] leading-relaxed text-muted md:mt-3 md:text-base">{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="bg-white py-12 md:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead eyebrow="Our projects" title="Projects across Noida & NCR" text="Homes, builder floors, factories and showrooms we have built, staffed or fitted out." />
            <Link href="/projects/" className="btn btn-dark self-start md:self-auto">View all projects <Arrow /></Link>
          </div>
          <ProjectGrid limit={6} />
        </div>
      </section>

      <ManpowerBlock />

      {/* GALLERY */}
      <section className="py-12 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Site gallery" title="Straight from our sites" text="Tap any photo to view it full screen." center />
          <div className="mt-8 md:mt-12"><Gallery count={9} /></div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-sand/60 py-12 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Client feedback" title="What our clients say about us" center />
          <div className="mt-8 md:mt-12"><TestimonialSlider /></div>
        </div>
      </section>

      <Brands />
      <Areas />

      {/* CALL BAND */}
      <section className="bg-navy-900 text-white">
        <div className="container-x grid items-center gap-8 py-12 md:grid-cols-[1fr_auto]">
          <div>
            <p className="font-display text-2xl font-extrabold md:text-3xl">Talk directly to the owner - no middlemen</p>
            <p className="mt-2 text-white/70">{site.hours}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {site.contacts.map((c) => (
              <a key={c.phone} href={`tel:+91${c.phone}`} className="flex items-center gap-3 rounded-lg bg-white/10 px-5 py-3 ring-1 ring-white/15 hover:bg-white/15">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-accent"><Phone className="h-5 w-5" /></span>
                <span><span className="block text-xs text-white/60">{c.name}</span><span className="font-display text-base md:text-lg font-bold">+91 {c.phone}</span></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + BLOG */}
      <section className="bg-white py-12 md:py-28">
        <div className="container-x grid gap-10 lg:gap-16 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="FAQ" title="Questions we hear on every site visit" />
            <div className="mt-8 divide-y divide-line border-y border-line">
              {faqs.map((f, i) => (
                <details key={f.q} className="group py-5" open={i === 0}>
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy-900">
                    {f.q}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-accent transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-end justify-between gap-4">
              <SectionHead eyebrow="From the blog" title="Site notes & guides" />
              <Link href="/blog/" className="hidden items-center gap-2 font-semibold text-accent-dark sm:inline-flex">All posts <Arrow /></Link>
            </div>
            <div className="mt-8 space-y-5">
              {posts.slice(0, 4).map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}/`} className="group flex gap-5 rounded-lg border border-line p-4 transition-colors hover:border-accent">
                  <div className="h-24 w-28 shrink-0 overflow-hidden rounded-md sm:w-36"><Img src={p.image} alt="" className="h-full w-full" /></div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent-dark">{p.category}</p>
                    <h3 className="mt-1.5 font-display font-bold leading-snug text-navy-900 group-hover:text-accent-dark">{p.title}</h3>
                    <p className="mt-1.5 text-sm text-muted">{formatDate(p.date)} · {p.readTime}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
