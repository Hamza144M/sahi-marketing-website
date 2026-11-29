import { Quote } from "lucide-react";
import Reveal from "./Reveal";
import { FacebookIcon } from "./icons";
import { testimonials } from "@/lib/content";
import { site } from "@/lib/site";

export default function Testimonials() {
  return (
    <section id="reviews" className="section">
      <div className="container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="kicker">Testimonials</p>
            <h2 className="h2 mt-5">What our clients say about working with us</h2>
          </Reveal>
          <Reveal delay={100}>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <FacebookIcon className="h-5 w-5 text-[#4C9AFF]" /> See all on Facebook
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 110}>
              <figure className="glass relative flex h-full flex-col rounded-[28px] p-7 transition duration-500 hover:border-white/20 md:p-8">
                <Quote className="absolute right-7 top-7 hidden h-10 w-10 text-red/25 sm:block" />
                <span className="flex items-center gap-2 self-start rounded-full bg-[#1877F2]/15 px-3 py-1.5 text-xs font-medium text-[#8AB8FF]">
                  <FacebookIcon className="h-3.5 w-3.5" /> Recommends Sahi Marketing Agency
                </span>
                <blockquote className="mt-6 flex-1 text-lg leading-relaxed text-white/85">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-7 flex items-center gap-3.5 border-t border-white/10 pt-5">
                  {t.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={t.photo} alt="" width={48} height={48} loading="lazy" className="h-12 w-12 shrink-0 rounded-full bg-white object-cover ring-2 ring-white/10" />
                  ) : (
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-red-ember to-red-deep font-display font-semibold ring-2 ring-white/10">
                      {t.initials}
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-sm text-white/50">Facebook review, {t.date}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
