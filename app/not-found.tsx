import Link from "next/link";
export default function NotFound() {
  return (
    <section className="container-x py-32 text-center">
      <p className="font-display text-7xl font-extrabold text-accent">404</p>
      <h1 className="mt-4 font-display text-2xl md:text-3xl font-bold text-navy-900">This page is still under construction</h1>
      <p className="mt-3 text-muted">The page you're looking for doesn't exist.</p>
      <Link href="/" className="btn btn-primary mt-8">Back to home</Link>
    </section>
  );
}
