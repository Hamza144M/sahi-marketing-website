import { MapPin, MessageCircle, Wallet, BadgeCheck } from "lucide-react";
import Reveal from "./Reveal";
import Counter from "./Counter";
import { caseStudy as c } from "@/lib/content";

export default function CaseStudies() {
  const max = Math.max(...c.campaigns.map((x) => x.conversations));
  return (
    <section id="work" className="section">
      <div className="container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="kicker">Case study</p>
            <h2 className="h2 mt-5">1,783 customer conversations for an aircon business in Johor Bahru</h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="lead max-w-sm">Real numbers from the client&apos;s Meta Ads Manager, not estimates.</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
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
                  <div>
                    <dd className="font-display text-2xl font-semibold sm:text-3xl xl:text-4xl"><Counter to={c.totals.conversations} /></dd>
                    <dt className="mt-1 flex items-center gap-1.5 text-[13px] text-white/50"><MessageCircle className="h-3.5 w-3.5 shrink-0" />Conversations</dt>
                  </div>
                  <div>
                    <dd className="font-display text-2xl font-semibold sm:text-3xl xl:text-4xl">{c.totals.spent}</dd>
                    <dt className="mt-1 flex items-center gap-1.5 text-[13px] text-white/50"><Wallet className="h-3.5 w-3.5 shrink-0" />Ad spend</dt>
                  </div>
                  <div>
                    <dd className="font-display text-2xl font-semibold sm:text-3xl xl:text-4xl">~RM6</dd>
                    <dt className="mt-1 text-[13px] text-white/50">Avg. cost per conversation</dt>
                  </div>
                </dl>

                <div className="mt-7 space-y-5">
                  {c.campaigns.map((x) => (
                    <div key={x.name}>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <p className="font-semibold">{x.name}</p>
                        <p className="text-sm text-white/55">
                          <span className="font-semibold text-white">{x.conversations}</span> conversations, {x.costPerResult} each, {x.spent} spent
                        </p>
                      </div>
                      <div className="mt-2.5 h-3 overflow-hidden rounded-full bg-white/[0.06]">
                        <div className="h-full rounded-full bg-gradient-to-r from-red-deep via-red to-red-ember" style={{ width: `${(x.conversations / max) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={120}>
            <figure className="glass flex h-full flex-col rounded-[28px] p-4 md:p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.screenshot}
                alt="Meta Ads Manager screenshot: Aircone Ads Dec 25 with 925 messaging conversations at MYR6.99 each, and Feb 25 with 858 conversations at MYR5.01 each"
                width={664}
                height={524}
                loading="lazy"
                className="w-full rounded-2xl"
              />
              <figcaption className="mt-4 flex items-start gap-2.5 px-1 text-sm text-white/55">
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-red-ember" />
                Screenshot from the client&apos;s Meta Ads Manager, both campaigns still active.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
