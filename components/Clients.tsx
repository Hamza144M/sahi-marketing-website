import Reveal from "./Reveal";
import { clients } from "@/lib/content";

export default function Clients() {
  return (
    <section aria-labelledby="clients-title" className="relative pb-4 pt-20 md:pt-28">
      <div className="container">
        <Reveal>
          <h2 id="clients-title" className="text-center font-display text-xl font-semibold text-white/80 md:text-2xl">
            Businesses we&apos;ve helped grow
          </h2>
        </Reveal>
        <ul className="mt-10 grid grid-cols-3 gap-x-4 gap-y-8 md:grid-cols-6">
          {clients.map((c, i) => (
            <Reveal as="li" key={c.name} delay={i * 70} className="flex flex-col items-center text-center">
              <span className="group relative block">
                <span className="absolute inset-0 rounded-full bg-red/40 opacity-0 blur-xl transition duration-500 group-hover:opacity-100" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.logo}
                  alt={`${c.name} logo`}
                  width={112}
                  height={112}
                  loading="lazy"
                  className="relative h-20 w-20 rounded-full object-cover ring-1 ring-white/15 transition duration-500 group-hover:scale-105 md:h-28 md:w-28"
                />
              </span>
              <span className="mt-3 text-[13px] leading-snug text-white/55">{c.name}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
