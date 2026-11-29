import { MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { caseStudies } from "@/lib/content";
import { site } from "@/lib/site";

export default function CaseStudies() {
  return (
    <section id="work" className="section">
      <div className="container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="kicker">Case studies</p>
            <h2 className="h2 mt-5">Campaigns built for aircon businesses</h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="lead max-w-sm">Facebook Ads and lead generation for servicing, installation and repair companies across Malaysia.</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {caseStudies.map((c, i) => {
            const max = Math.max(...c.bars);
            return (
              <Reveal key={c.client} delay={i * 110}>
                <article className="glass group relative h-full overflow-hidden rounded-[28px] p-6 transition duration-500 hover:border-red/40 hover:shadow-glow-lg md:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-red/15 px-3 py-1 text-xs font-semibold text-red-ember">{c.channel}</span>
                    {site.showSampleTags && <span className="text-[11px] text-white/40">Sample figures</span>}
                  </div>

                  {/* mini dashboard */}
                  <div className="mt-6 rounded-2xl border border-white/[0.07] bg-black/40 p-4">
                    <div className="flex h-28 items-end gap-2">
                      {c.bars.map((b, j) => (
                        <div key={j} className="flex-1 rounded-t-md bg-gradient-to-t from-red-deep to-red-ember opacity-80 transition-all duration-700 group-hover:opacity-100" style={{ height: `${(b / max) * 100}%`, transitionDelay: `${j * 40}ms` }} />
                      ))}
                    </div>
                    <div className="mt-2 flex justify-between text-[10px] text-white/35"><span>Week 1</span><span>Week 7</span></div>
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold">{c.client}</h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-white/50"><MapPin className="h-3.5 w-3.5" />{c.location}</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-white/65">{c.summary}</p>

                  <dl className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
                    {c.metrics.map((m) => (
                      <div key={m.label}>
                        <dd className="font-display text-xl font-semibold">{m.value}</dd>
                        <dt className="mt-0.5 text-[12px] leading-tight text-white/45">{m.label}</dt>
                      </div>
                    ))}
                  </dl>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
