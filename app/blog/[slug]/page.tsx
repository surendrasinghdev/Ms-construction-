import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BASE_PATH } from "@/lib/site";
import { formatDate, posts } from "@/lib/posts";
import { Img } from "@/components/Img";
import { Arrow } from "@/components/Icon";
import { CTABand } from "@/components/Blocks";

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const html = p.html.replaceAll('href="/', `href="${BASE_PATH}/`);
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <article>
        <header className="bg-navy-900 text-white">
          <div className="container-x max-w-4xl py-10 md:py-20">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60"><Link href="/" className="-my-2 inline-block py-2 hover:text-white">Home</Link> / <Link href="/blog/" className="-my-2 inline-block py-2 hover:text-white">Blog</Link></nav>
            <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-accent-light">{p.category}</p>
            <h1 className="mt-3 font-display text-2xl font-extrabold leading-tight md:text-5xl">{p.title}</h1>
            <p className="mt-5 text-white/65">By {p.author} · {formatDate(p.date)} · {p.readTime}</p>
          </div>
        </header>
        <div className="container-x max-w-4xl">
          <div className="-mt-0 aspect-[16/8] overflow-hidden rounded-b-lg md:rounded-lg md:mt-10"><Img src={p.image} alt="" className="h-full w-full" priority /></div>
          <div className="mx-auto max-w-3xl py-12 md:py-16">
            <p className="text-xl leading-relaxed text-navy-900">{p.excerpt}</p>
            <div className="prose-ms mt-8 text-[1.06rem]" dangerouslySetInnerHTML={{ __html: html }} />
            <div className="mt-8 md:mt-12 rounded-lg border border-line bg-white p-6 md:flex md:items-center md:justify-between md:gap-6">
              <div>
                <p className="font-display text-base md:text-lg font-bold text-navy-900">Have a question about your site?</p>
                <p className="mt-1 text-muted">Ask us directly - no obligation.</p>
              </div>
              <Link href="/contact/" className="btn btn-primary mt-4 md:mt-0">Contact us <Arrow /></Link>
            </div>
          </div>
        </div>
      </article>
      <section className="bg-white py-10 md:py-16">
        <div className="container-x">
          <h2 className="font-display text-2xl font-extrabold text-navy-900">More from the blog</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {more.map((m) => (
              <Link key={m.slug} href={`/blog/${m.slug}/`} className="group overflow-hidden rounded-lg border border-line bg-paper">
                <div className="aspect-[16/10] overflow-hidden"><Img src={m.image} alt="" className="h-full w-full" /></div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent-dark">{m.category}</p>
                  <h3 className="mt-2 font-display font-bold text-navy-900 group-hover:text-accent-dark">{m.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTABand />
    </>
  );
}
