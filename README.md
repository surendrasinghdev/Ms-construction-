# M S Construction — Website

Next.js 16 + Tailwind CSS v4 website for M S Construction, Sector 72, Noida.
Exported as a **fully static site** (plain HTML/CSS/JS) — runs on any normal server / shared hosting.

## Pages
- Home, About Us, Services (+ 6 service detail pages), Blog (+ 5 posts), Contact

## Commands
```bash
npm install
npm run dev        # local development at http://localhost:3000
npm run build      # static export → ./out  (upload contents of /out to public_html)
npm run build:gh   # same, but for GitHub Pages sub-path /Ms-construction-
```

## Editing content
- Business details, services, projects, testimonials: `lib/site.ts`
- Blog posts: `lib/posts.ts`
- Logo: `components/Logo.tsx` and `public/logo.svg`

## Placeholders to replace before going live
- Email `info@msconstruction.in`, year established, stats, projects, testimonials
- Stock photos (Unsplash) → replace with real site photos
- Contact form sends the enquiry to WhatsApp (no backend needed)
