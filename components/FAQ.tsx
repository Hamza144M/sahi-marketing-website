"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import { faqs } from "@/lib/content";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section">
      <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="kicker">FAQ</p>
          <h2 className="h2 mt-5">Questions we hear often</h2>
          <p className="lead mt-6">Something else on your mind? Ask us on WhatsApp and we&apos;ll reply quickly.</p>
        </Reveal>
        <Reveal delay={100}>
          <div className="space-y-3">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className={`glass rounded-3xl transition duration-500 ${isOpen ? "border-red/40" : ""}`}>
                  <h3>
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-${i}`}
                      className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-display text-lg font-semibold md:px-7 md:text-xl"
                    >
                      {f.q}
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition duration-500 ${isOpen ? "rotate-45 bg-red" : "bg-white/[0.07]"}`}>
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  <div id={`faq-${i}`} role="region" className={`grid transition-all duration-500 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-[15px] leading-relaxed text-white/65 md:px-7">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
