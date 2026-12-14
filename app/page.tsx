import Link from "next/link";
import { IMG, projects, services, site, stats, testimonials } from "@/lib/site";
import { posts, formatDate } from "@/lib/posts";
import { Img } from "@/components/Img";
import { Arrow, Check, Icon, Phone } from "@/components/Icon";
import { CTABand, SectionHead } from "@/components/Blocks";

const process = [
  { t: "Site visit", d: "We visit the plot or premises, understand what you need and take measurements. Free within Noida & Greater Noida." },
  { t: "Estimate & BOQ", d: "You get a written estimate with item-wise quantities, brands and a realistic timeline — no one-line quotes." },
  { t: "Build & update", d: "A dedicated supervisor runs the site. You get photo updates on WhatsApp and pay stage by stage." },
  { t: "Handover", d: "Final walkthrough, snag list closed, plumbing drawings and warranty documents handed over." },
];

const faqs = [
  { q: "Which areas do you work in?", a: "Noida, Greater Noida, Greater Noida West, Ghaziabad, East Delhi and nearby NCR locations. Manpower can be supplied across NCR." },
  { q: "Do you take small jobs as well?", a: "Yes. Plumbing repairs, bathroom renovations, waterproofing and small civil jobs are a big part of our everyday work." },
  { q: "How do payments work?", a: "For construction we follow stage-wise payments linked to completed work. Manpower is billed weekly or monthly with attendance sheets. GST invoices are provided." },
  { q: "Can I see your ongoing sites?", a: "Of course. Call Madhav Singh and we'll arrange a visit to a running site near you." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="grid-lines absolute inset-0" />
        <div className="container-x relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div>
            <span className="eyebrow light">Civil contractor · Sector 72, Noida</span>
            <h1 className="mt-5 font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-[4.1rem]">
              Strong structures.<br />
              <span className="text-accent">Straight answers.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              From the first excavation to the last tap fitting — M S Construction builds homes, builder floors and commercial
              sites across Noida & NCR, with our own skilled workforce and plumbers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact/" className="btn btn-primary">Get a free site visit <Arrow /></Link>
              <a href={`tel:+91${site.contacts[0].phone}`} className="btn btn-outline text-white"><Phone /> +91 {site.contacts[0].phone}</a>
            </div>
            <ul className="mt-10 grid gap-3 text-[0.95rem] text-white/80 sm:grid-cols-3">
              {["GST-registered firm", "Stage-wise payments", "Weekly photo updates"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Check className="h-5 w-5 text-accent" />{t}</li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg lg:aspect-[4/4.4]">
              <Img src={IMG.hero} alt="M S Construction team working on an RCC structure" className="h-full w-full" priority />
            </div>
            <div className="absolute -bottom-6 left-4 right-4 rounded-lg bg-white p-5 text-ink shadow-2xl sm:left-auto sm:right-6 sm:w-80 lg:-left-10 lg:right-auto">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted">
                <span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />On site now</span>
                <span>Sector 72</span>
              </div>
              <p className="mt-2 font-display text-lg font-bold text-navy-900">G+3 Builder Floor</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-sand"><div className="h-full w-[72%] rounded-full bg-accent" /></div>
              <p className="mt-2 text-sm text-muted">3rd slab cast · brickwork in progress</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead eyebrow="What we do" title="One contractor for structure, manpower and plumbing" />
            <Link href="/services/" className="inline-flex items-center gap-2 font-semibold text-accent-dark hover:gap-3">All services <Arrow /></Link>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Link key={s.slug} href={`/services/${s.slug}/`} className="group relative flex flex-col bg-white p-7 transition-colors hover:bg-navy-900 md:p-8">
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-md bg-accent-soft text-accent-dark transition-colors group-hover:bg-accent group-hover:text-white">
                    <Icon name={s.icon} className="h-7 w-7" />
                  </span>
                  <span className="font-display text-sm font-bold text-concrete group-hover:text-white/40">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-navy-900 group-hover:text-white">{s.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted group-hover:text-white/70">{s.short}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-dark group-hover:text-accent">Learn more <Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div className="relative grid grid-cols-5 gap-4">
            <div className="col-span-3 aspect-[3/4] overflow-hidden rounded-lg">
              <Img src={IMG.workers} alt="Site supervisor checking work" className="h-full w-full" />
            </div>
            <div className="col-span-2 flex flex-col gap-4 pt-12">
              <div className="aspect-square overflow-hidden rounded-lg"><Img src={IMG.blueprint} alt="Construction drawings on site" className="h-full w-full" /></div>
              <div className="rounded-lg bg-navy-900 p-5 text-white">
                <p className="font-display text-4xl font-extrabold text-accent">{new Date().getFullYear() - site.established}+</p>
                <p className="mt-1 text-sm text-white/70">years of work in Noida & NCR</p>
              </div>
            </div>
          </div>
          <div>
            <SectionHead eyebrow="About M S Construction" title="A local contractor you can actually reach on the phone" />
            <p className="mt-5 text-lg leading-relaxed text-muted">
              M S Construction started as a small civil and plumbing team in Noida and has grown into a full contracting firm with its own masons,
              shuttering carpenters, bar benders and plumbers. Most of our work still comes the old way — from people whose houses we built
              recommending us to their neighbours.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {["Own workforce, not sub-sub-contracted", "Supervisor on every site", "Transparent BOQ & billing", "Work to engineer's drawings"].map((t) => (
                <li key={t} className="flex items-start gap-3 font-medium text-navy-900"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-white"><Check className="h-3.5 w-3.5" /></span>{t}</li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap items-center gap-6 border-t border-line pt-7">
              <div>
                <p className="font-display text-lg font-bold text-navy-900">Madhav Singh</p>
                <p className="text-sm text-muted">Proprietor, M S Construction</p>
              </div>
              <Link href="/about/" className="btn btn-dark ml-auto">Our story <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-navy-900 text-white">
        <div className="container-x grid grid-cols-2 divide-white/10 py-12 md:grid-cols-4 md:divide-x">
          {stats.map((s) => (
            <div key={s.label} className="px-4 py-4 text-center md:px-6">
              <p className="font-display text-4xl font-extrabold md:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm text-white/65">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="How we work" title="No surprises — from first visit to handover" center />
          <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.t} className="relative rounded-lg border border-line bg-white p-7">
                <span className="font-display text-5xl font-extrabold text-accent/20">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-bold text-navy-900">{p.t}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Recent work" title="Projects across Noida & NCR" text="A few of the sites we've built, staffed or fitted out in the last two years." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <article key={p.title} className="group overflow-hidden rounded-lg border border-line bg-paper">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Img src={p.image} alt={p.title} className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
                  <span className={`absolute left-4 top-4 rounded px-2.5 py-1 text-xs font-semibold ${p.status === "Ongoing" ? "bg-accent text-white" : "bg-white text-navy-900"}`}>{p.status}</span>
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent-dark">{p.type} · {p.year}</p>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy-900">{p.title}</h3>
                  <p className="mt-1 text-muted">{p.place}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Client feedback" title="What our clients say" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="flex flex-col rounded-lg bg-white p-8 shadow-[0_1px_0_#ddd8cd]">
                <div className="flex gap-1 text-accent" aria-label="5 out of 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" /></svg>
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 text-[1.05rem] leading-relaxed text-ink">“{t.quote}”</blockquote>
                <figcaption className="mt-6 border-t border-line pt-5">
                  <p className="font-semibold text-navy-900">{t.name}</p>
                  <p className="text-sm text-muted">{t.meta}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + BLOG */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="FAQ" title="Questions we hear on every site visit" />
            <div className="mt-8 divide-y divide-line border-y border-line">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy-900">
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
              {posts.slice(0, 3).map((p) => (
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
