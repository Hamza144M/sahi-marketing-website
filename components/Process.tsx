import Reveal from "./Reveal";
import { process } from "@/lib/content";

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="kicker justify-center">Our process</p>
          <h2 className="h2 mt-5">From first message to steady leads in five steps</h2>
        </Reveal>

        <ol className="relative mt-16 grid gap-4 lg:grid-cols-5">
          <div aria-hidden className="absolute left-[10%] right-[10%] top-[34px] hidden h-px bg-gradient-to-r from-transparent via-red/70 to-transparent lg:block" />
          {process.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 110} className="relative">
              <div className="flex gap-5 lg:flex-col lg:items-center lg:text-center">
                <span className="relative z-10 grid h-[68px] w-[68px] shrink-0 place-items-center rounded-full border border-red/50 bg-ink font-display text-2xl font-semibold shadow-glow">
                  {i + 1}
                </span>
                <div className="pb-6 lg:pb-0">
                  <h3 className="text-xl font-semibold lg:mt-5">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/60">{p.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
