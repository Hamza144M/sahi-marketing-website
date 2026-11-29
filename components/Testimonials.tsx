import { Star, Quote } from "lucide-react";
import Reveal from "./Reveal";
import { testimonials } from "@/lib/content";
import { site } from "@/lib/site";

export default function Testimonials() {
  return (
    <section id="reviews" className="section">
      <div className="container">
        <Reveal className="max-w-2xl">
          <p className="kicker">Testimonials</p>
          <h2 className="h2 mt-5">What business owners say about working with us</h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 110}>
              <figure className="glass relative flex h-full flex-col rounded-[28px] p-7 transition duration-500 hover:border-white/20">
                <Quote className="absolute right-6 top-6 h-10 w-10 text-red/25" />
                <div className="flex gap-1 text-red-ember" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="h-4 w-4 fill-current" />)}
                </div>
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-white/85">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-7 flex items-center gap-3.5 border-t border-white/10 pt-5">
                  {/* Placeholder photo: swap for <Image src="/clients/name.jpg" ... /> once you have real client photos */}
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-red-ember to-red-deep font-display font-semibold ring-2 ring-white/10">
                    {t.initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-sm text-white/50">{t.role}</span>
                  </span>
                </figcaption>
                {site.showSampleTags && (
                  <span className="mt-4 self-start rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/40">Sample review: replace before launch</span>
                )}
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
