import { Check } from "lucide-react";
import Reveal from "./Reveal";
import { whyUs } from "@/lib/content";
import { waLink } from "@/lib/site";
import { WhatsappIcon } from "./icons";

export default function WhyUs() {
  return (
    <section id="why-us" className="section">
      <div className="container">
        <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-carbon px-6 py-16 md:px-14 md:py-20">
          <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-red/30 blur-[120px]" />
          <div className="relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal className="lg:sticky lg:top-32 lg:self-start">
              <p className="kicker">Why choose us</p>
              <h2 className="h2 mt-5">A small, focused team that treats your budget like its own</h2>
              <p className="lead mt-6">You work directly with the people running your ads. No account managers in between, no long contracts.</p>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary mt-9">
                <WhatsappIcon className="h-5 w-5" /> Talk to us today
              </a>
            </Reveal>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {whyUs.map((w, i) => (
                <Reveal as="li" key={w.title} delay={(i % 2) * 90} className="border-t border-white/10 py-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-red text-white"><Check className="h-4 w-4" strokeWidth={3} /></span>
                    <h3 className="text-lg font-semibold">{w.title}</h3>
                  </div>
                  <p className="mt-3 pl-10 text-[15px] leading-relaxed text-white/60">{w.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
