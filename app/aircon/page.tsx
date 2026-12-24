import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import { Check, ChevronDown, Clock, Megaphone, ShieldCheck, Snowflake, Users, Wind } from "lucide-react";
import { FacebookIcon, WhatsappIcon } from "@/components/icons";
import { site } from "@/lib/site";
import { AIRCON_WA, caseStudy, faqs, included, packages, problems, stats, steps, testimonial, why } from "@/lib/aircon";

const title = "Aircond Marketing Agency Malaysia | Facebook Ads for Aircon";
const description =
  "Sahi Marketing is an aircond marketing agency in Malaysia. Facebook & Google Ads for aircon businesses. 1,868 WhatsApp leads for a JB client. Free ad plan.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "aircond marketing agency",
    "aircond marketing agency Malaysia",
    "aircon marketing agency",
    "aircond marketing",
    "aircon marketing Malaysia",
    "Facebook Ads for aircon",
    "aircon Facebook Ads",
    "Facebook Ads Malaysia",
    "Johor Bahru Facebook Ads",
    "WhatsApp leads Malaysia",
  ],
  alternates: { canonical: "/aircon" },
  openGraph: { type: "website", url: "/aircon", title, description, locale: "en_MY", siteName: site.name },
  twitter: { card: "summary_large_image", title, description },
};

const wa = { href: AIRCON_WA, target: "_blank", rel: "noopener noreferrer" } as const;

const pageUrl = `${site.url}/aircon`;
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Aircond Marketing Agency Malaysia",
    serviceType: "Aircond marketing: Facebook Ads, Instagram Ads and Google Ads for aircon businesses",
    url: pageUrl,
    description,
    areaServed: { "@type": "Country", name: "Malaysia" },
    provider: { "@type": "ProfessionalService", name: site.name, url: site.url, telephone: "+923426990105" },
    offers: packages.map((p) => ({
      "@type": "Offer",
      name: p.name,
      priceCurrency: "MYR",
      price: p.price.replace(/[^0-9.]/g, ""),
      url: `${pageUrl}#pricing`,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

function WaButton({ children, big = false, className = "" }: { children: React.ReactNode; big?: boolean; className?: string }) {
  return (
    <a {...wa} className={`lp-cta ${big ? "min-h-[60px] px-8 text-lg" : "min-h-[52px] px-6 text-base"} ${className}`}>
      <WhatsappIcon className={big ? "h-6 w-6" : "h-5 w-5"} />
      {children}
    </a>
  );
}

function Shot({ src, w, h, alt, caption, eager = false }: { src: string; w: number; h: number; alt: string; caption: string; eager?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[#D7E8F4] bg-white shadow-[0_20px_50px_-24px_rgba(11,31,58,0.35)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} width={w} height={h} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" className="block h-auto w-full" />
      <figcaption className="border-t border-[#E3EEF6] px-4 py-3 text-sm text-[#40566F]">{caption}</figcaption>
    </figure>
  );
}

const problemIcons = { users: Users, boost: Megaphone, clock: Clock };

export default function AirconPage() {
  return (
    <div className="lp min-h-screen bg-white pb-24 text-[#0B1F3A] md:pb-0">
      {/* 1. Header */}
      <header className="sticky top-0 z-40 border-b border-[#E3EEF6] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-nav-dark.svg" alt="Sahi Marketing Agency logo" width={490} height={262} className="h-12 w-auto md:h-14" fetchPriority="high" />
          <a {...wa} className="lp-cta min-h-[48px] px-5 text-[15px]">
            <WhatsappIcon className="h-5 w-5" /> WhatsApp Us
          </a>
        </div>
      </header>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main">
        {/* 2. Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F2F8FC] to-white">
          <Wind aria-hidden className="pointer-events-none absolute -right-10 top-10 h-64 w-64 text-[#1E9BD7]/10" strokeWidth={1} />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 md:grid-cols-[1.1fr_1fr] md:pb-24 md:pt-16">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#BFE0F2] bg-white px-4 py-2 text-sm font-semibold text-[#155E86]">
                <Snowflake className="h-4 w-4 text-[#1E9BD7]" /> For aircon service businesses in Malaysia
              </p>
              <h1 className="mt-5 text-[2.4rem] font-extrabold leading-[1.08] tracking-tight md:text-6xl">
                More Aircon Bookings on WhatsApp, From Facebook Ads
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#33475F]">
                We specialise in Facebook Ads for aircon companies. Our Johor Bahru client got <strong className="text-[#0B1F3A]">1,868 WhatsApp enquiries</strong> at about <strong className="text-[#0B1F3A]">RM6 each</strong>.
              </p>
              <p lang="ms" className="mt-3 text-base italic text-[#40566F]">Lebih ramai customer WhatsApp untuk bisnes aircond anda.</p>
              <div className="mt-8">
                <WaButton big className="w-full sm:w-auto">Get My Free Ad Plan on WhatsApp</WaButton>
                <p className="mt-3 text-sm text-[#40566F]">Free plan · No long contracts · Reply within a few hours</p>
              </div>
            </div>
            <div className="mx-auto w-full max-w-md">
              <Shot {...caseStudy.shots[0]} caption="Real Meta Ads Manager screenshot: JB aircon campaign" eager />
            </div>
          </div>
        </section>

        {/* 3. Proof bar */}
        <section aria-label="Results" className="border-y border-[#E3EEF6] bg-white">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-[#E3EEF6] md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-white px-5 py-7 text-center">
                <dd className="text-3xl font-extrabold text-[#0B1F3A] md:text-4xl">{s.value}</dd>
                <dt className="mt-1.5 text-sm leading-snug text-[#40566F]">{s.label}</dt>
              </div>
            ))}
          </dl>
        </section>

        {/* 4. Case study */}
        <section id="case-study" className="scroll-mt-20 bg-[#F2F8FC] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <p className="text-sm font-bold text-[#155E86]">Case study</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">
              {caseStudy.client}, {caseStudy.location}
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#33475F]">{caseStudy.intro}</p>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold">What we did</h3>
                  <ul className="mt-4 space-y-3">
                    {caseStudy.did.map((d) => (
                      <li key={d} className="flex gap-3 text-[17px] leading-snug text-[#33475F]">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#1E9BD7]" strokeWidth={3} /> {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-[#0B1F3A] p-6 text-white">
                  <h3 className="text-xl font-bold">Results</h3>
                  <ul className="mt-4 space-y-3">
                    {caseStudy.results.map((r) => (
                      <li key={r} className="flex gap-3 text-[17px] font-semibold leading-snug">
                        <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#1E9BD7]"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span> {r}
                      </li>
                    ))}
                  </ul>
                </div>
                <WaButton className="w-full sm:w-auto">I Want Results Like This</WaButton>
              </div>
              <div className="space-y-5">
                {caseStudy.shots.map((s) => <Shot key={s.src} {...s} />)}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Problem */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight md:text-4xl">
              Hot season is busy. But are customers finding you or your competitor?
            </h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {problems.map((p) => {
                const Icon = problemIcons[p.icon];
                return (
                  <li key={p.text} className="rounded-2xl border border-[#E3EEF6] bg-white p-6">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#F2F8FC] text-[#1E9BD7]"><Icon className="h-6 w-6" /></span>
                    <p className="mt-4 text-[17px] font-semibold leading-snug">{p.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* 6. How it works */}
        <section id="how-it-works" className="scroll-mt-20 bg-[#F2F8FC] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">How it works</h2>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="rounded-2xl bg-white p-6 shadow-[0_10px_30px_-20px_rgba(11,31,58,0.4)]">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[#0B1F3A] text-lg font-extrabold text-white">{i + 1}</span>
                  <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-[17px] leading-relaxed text-[#33475F]">{s.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10">
              <WaButton className="w-full sm:w-auto">Get My Free Ad Plan on WhatsApp</WaButton>
            </div>
          </div>
        </section>

        {/* 7. What's included */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">What&apos;s included</h2>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {included.map((x) => (
                <li key={x} className="flex gap-3 rounded-xl border border-[#E3EEF6] p-4 text-[17px] leading-snug">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#1E9BD7]" strokeWidth={3} /> {x}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 8. Pricing */}
        <section id="pricing" className="scroll-mt-20 bg-[#F2F8FC] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Simple monthly pricing</h2>
            <p className="mt-3 flex max-w-2xl gap-2.5 text-[16px] leading-relaxed text-[#33475F]">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#1E9BD7]" />
              Your ad budget is paid directly from your card to Facebook and Google. We never hold your money.
            </p>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {packages.map((p) => (
                <div key={p.name} className={`relative flex flex-col rounded-3xl bg-white p-7 ${p.featured ? "border-2 border-[#1E9BD7] shadow-[0_24px_60px_-30px_rgba(30,155,215,0.6)]" : "border border-[#D7E8F4]"}`}>
                  {p.featured && (
                    <span className="absolute -top-3.5 left-7 rounded-full bg-[#0B1F3A] px-3 py-1 text-xs font-bold text-white">All platforms</span>
                  )}
                  <h3 className="text-lg font-bold">{p.name}</h3>
                  <p className="mt-2 whitespace-nowrap text-4xl font-extrabold">
                    {p.price}<span className="text-lg font-semibold text-[#40566F]"> / month</span>
                  </p>
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {p.points.map((x) => (
                      <li key={x} className="flex gap-2.5 text-[16px] leading-snug"><Check className="mt-0.5 h-5 w-5 shrink-0 text-[#1E9BD7]" strokeWidth={3} /> {x}</li>
                    ))}
                  </ul>
                  <WaButton className="mt-7 w-full">Ask About This Package</WaButton>
                </div>
              ))}
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
              {["No long contracts", "Cancel anytime", "Free ad plan before you decide"].map((x) => (
                <li key={x} className="flex gap-2.5 font-semibold"><Check className="h-5 w-5 text-[#1E9BD7]" strokeWidth={3} /> {x}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. Testimonial */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">What our clients say</h2>
            <figure className="mt-10 max-w-2xl rounded-3xl border border-[#E3EEF6] bg-white p-7 shadow-[0_20px_50px_-30px_rgba(11,31,58,0.45)] md:p-9">
              <p className="text-sm font-semibold text-[#40566F]">Eco Aircon Cool, Johor Bahru (another aircon client)</p>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#EAF3FF] px-3 py-1.5 text-xs font-bold text-[#1A56B8]">
                <FacebookIcon className="h-3.5 w-3.5" /> Facebook review
              </p>
              <blockquote className="mt-5 text-xl font-semibold leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-[#E3EEF6] pt-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={testimonial.photo} alt="Eco Aircon Cool logo" width={48} height={48} loading="lazy" className="h-12 w-12 rounded-full object-cover ring-1 ring-[#E3EEF6]" />
                <span>
                  <span className="block font-bold">{testimonial.name}</span>
                  <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#155E86] underline underline-offset-2">
                    See our Facebook reviews
                  </a>
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 10. Why Sahi */}
        <section className="bg-[#F2F8FC] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Why Sahi Marketing</h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {why.map((w) => (
                <li key={w} className="flex gap-3 rounded-2xl bg-white p-6 text-[17px] leading-relaxed">
                  <Snowflake className="mt-1 h-5 w-5 shrink-0 text-[#1E9BD7]" /> {w}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 11. FAQ */}
        <section id="faq" className="scroll-mt-20 py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-5">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Questions</h2>
            <div className="mt-8 divide-y divide-[#E3EEF6] rounded-2xl border border-[#E3EEF6]">
              {faqs.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[17px] font-bold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#1E9BD7] transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="px-5 pb-5 text-[16px] leading-relaxed text-[#33475F]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 12. Final CTA */}
        <section className="bg-[#0B1F3A] py-16 text-white md:py-24">
          <div className="mx-auto max-w-3xl px-5 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">Ready for more aircon bookings this month?</h2>
            <p className="mt-4 text-lg text-[#C9DCEC]">Get your free Facebook ad plan. No cost, no obligation.</p>
            <WaButton big className="mt-8 w-full sm:w-auto">Chat With Us on WhatsApp</WaButton>
          </div>
        </section>
      </main>

      {/* 13. Footer */}
      <footer className="bg-[#081729] py-10 text-sm text-[#C9DCEC]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 md:flex-row md:items-center md:justify-between">
          <p className="font-bold text-white">SAHI MARKETING AGENCY</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><a {...wa} className="hover:text-white">WhatsApp: {site.whatsappDisplay}</a></li>
            <li><a href={site.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white">Facebook: facebook.com/sahimarketing</a></li>
            <li><a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a></li>
            <li><a href="https://sahimarketing.agency" className="hover:text-white">sahimarketing.agency</a></li>
          </ul>
          <p>© 2026 Sahi Marketing Agency</p>
        </div>
      </footer>

      {/* Floating WhatsApp button (all sizes) */}
      <a {...wa} aria-label="Chat with us on WhatsApp" className="fixed bottom-24 right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-[#0B1F3A] shadow-[0_10px_30px_-6px_rgba(37,211,102,0.7)] md:bottom-6 md:right-6">
        <WhatsappIcon className="h-7 w-7" />
      </a>

      {/* Sticky bottom CTA bar (mobile) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E3EEF6] bg-white/95 p-3 backdrop-blur md:hidden">
        <WaButton className="w-full">Get My Free Ad Plan</WaButton>
      </div>
    </div>
  );
}
