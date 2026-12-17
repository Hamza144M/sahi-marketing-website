import { MapPin, BadgeCheck } from "lucide-react";
import Reveal from "./Reveal";
import Counter from "./Counter";
import { caseStudies, type CaseStudy } from "@/lib/content";

function Study({ c, flip }: { c: CaseStudy; flip: boolean }) {
  const max = c.campaigns ? Math.max(...c.campaigns.map((x) => x.conversations)) : 0;
  return (
    <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
      <Reveal className={flip ? "lg:order-2" : ""}>
        <article className="glass relative h-full overflow-hidden rounded-[28px] p-6 md:p-9">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-red/25 blur-[90px]" />
          <div className="relative">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-red/15 px-3 py-1 text-xs font-semibold text-red-ember">{c.channel}</span>
              <span className="flex items-center gap-1.5 text-sm text-white/55"><MapPin className="h-3.5 w-3.5" />{c.location}</span>
            </div>
            <h3 className="mt-6 text-2xl font-semibold md:text-3xl">{c.client}</h3>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-white/65">{c.summary}</p>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-white/10 py-6">
              {c.headline.map((h) => (
                <div key={h.label}>
                  <dd className="whitespace-nowrap font-display text-xl font-semibold sm:text-3xl xl:text-[2.1rem]">
                    {h.unit && <span className="mr-1 align-[0.35em] text-[0.45em] font-medium text-white/55">{h.unit}</span>}
                    {h.count ? <Counter to={h.count} /> : h.value}
                  </dd>
                  <dt className="mt-1 text-[13px] leading-snug text-white/50">{h.label}</dt>
                </div>
              ))}
            </dl>

            {c.campaigns && (
              <div className="mt-7 space-y-5">
                {c.campaigns.map((x) => (
                  <div key={x.name}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="font-semibold">{x.name}</p>
                      <p className="text-sm text-white/55">
                        <span className="font-semibold text-white">{x.conversations}</span> conversations, {x.detail}
                      </p>
                    </div>
                    <div className="mt-2.5 h-3 overflow-hidden rounded-full bg-white/[0.06]">
                      <div className="h-full rounded-full bg-gradient-to-r from-red-deep via-red to-red-ember" style={{ width: `${(x.conversations / max) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {c.extra && (
              <dl className={`mt-7 grid gap-4 ${c.extra.length === 3 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"}`}>
                {c.extra.map((e) => (
                  <div key={e.label} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
                    <dd className="font-display text-2xl font-semibold">{e.value}</dd>
                    <dt className="mt-1 text-[13px] text-white/50">{e.label}</dt>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </article>
      </Reveal>

      <Reveal delay={120} className={flip ? "lg:order-1" : ""}>
        <figure className="glass flex h-full flex-col justify-center rounded-[28px] p-4 md:p-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.screenshot.src} alt={c.screenshot.alt} width={c.screenshot.width} height={c.screenshot.height} loading="lazy" className="w-full rounded-2xl" />
          <figcaption className="mt-4 flex items-start gap-2.5 px-1 text-sm text-white/55">
            <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-red-ember" />
            {c.screenshot.caption}
          </figcaption>
        </figure>
      </Reveal>
    </div>
  );
}

export default function CaseStudies() {
  return (
    <section id="work" className="section">
      <div className="container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="kicker">Case studies</p>
            <h2 className="h2 mt-5">Over 10,000 customer conversations from our campaigns</h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="lead max-w-sm">Real numbers from our clients&apos; Meta Ads Manager, across Malaysia, the Middle East and Pakistan, plus a page grown past 100K followers. Not estimates.</p>
          </Reveal>
        </div>

        <div className="mt-14 space-y-6">
          {caseStudies.map((c, i) => <Study key={c.client} c={c} flip={i % 2 === 1} />)}
        </div>
      </div>
    </section>
  );
}
