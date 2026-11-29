# SAHI MARKETING AGENCY website

Next.js 16 + React 19 + Tailwind CSS 3. One-page, lead-focused site; every call to action opens WhatsApp (+92 342 6990105).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (Vercel / Node hosting)
npm run export     # fully static site in /out (Netlify, cPanel, any static host)
```

## Before launch

1. **Domain:** set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` (Vercel env var or `.env.local`). It's used for canonical URLs, sitemap, Open Graph and schema.
2. **Testimonials and case studies** in `lib/content.ts` are sample content. Replace them with real client reviews and real campaign numbers, then set `showSampleTags: false` in `lib/site.ts`.
3. **Client photos:** put images in `/public/clients/` and swap the initials avatar in `components/Testimonials.tsx` for `next/image`.

## Where things live

| What | File |
|---|---|
| Phone, Facebook URL, WhatsApp message | `lib/site.ts` |
| All copy (services, FAQ, process, why us, case studies, reviews) | `lib/content.ts` |
| Colours, fonts, animations | `tailwind.config.ts`, `app/globals.css` |
| SEO meta, Open Graph, JSON-LD schema (Organization, Service catalog, FAQPage) | `app/layout.tsx` |
| Social share image | `app/opengraph-image.tsx` |
| Sitemap / robots | `app/sitemap.ts`, `app/robots.ts` |

## Contact form

There's no backend: the form validates name and phone, then opens WhatsApp with all the details pre-filled, so every enquiry arrives as a WhatsApp message. To also collect leads by email, connect a service like Formspree or a Next.js route handler in `components/Contact.tsx`.
