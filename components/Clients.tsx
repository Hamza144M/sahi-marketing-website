import Reveal from "./Reveal";
import { FacebookIcon } from "./icons";
import { clients } from "@/lib/content";

type Client = (typeof clients)[number];

function Item({ c, i, copy }: { c: Client; i: number; copy: boolean }) {
  const inner = (
    <>
      <span className="relative block animate-float" style={{ animationDelay: `${-i * 1.1}s` }}>
        {/* spinning red ring */}
        <span
          aria-hidden
          className="absolute -inset-[5px] animate-[spin_7s_linear_infinite] rounded-full opacity-70 transition duration-500 group-hover:opacity-100"
          style={{
            background: "conic-gradient(from 0deg, #F70504, transparent 35%, transparent 60%, #FF3B2F 85%, #F70504)",
            animationDelay: `${-i * 0.9}s`,
          }}
        />
        {/* glow */}
        <span aria-hidden className="absolute -inset-3 rounded-full bg-red/30 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100" />
        <span className="relative block rounded-full bg-ink p-[3px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={c.logo}
            alt={copy ? "" : `${c.name} logo`}
            width={112}
            height={112}
            loading="lazy"
            className="h-24 w-24 rounded-full object-cover transition duration-500 group-hover:scale-[1.06] md:h-28 md:w-28"
          />
        </span>
      </span>
      <span className="mt-4 flex items-center gap-1.5 whitespace-nowrap text-[13px] text-white/55 transition group-hover:text-white">
        {c.name}
        {c.url && <FacebookIcon className="h-3.5 w-3.5 shrink-0 text-[#4C9AFF]" />}
      </span>
    </>
  );

  const cls = "group flex flex-col items-center px-6 py-6 md:px-9";
  return c.url ? (
    <a
      href={c.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy ? undefined : `${c.name} on Facebook`}
      aria-hidden={copy || undefined}
      tabIndex={copy ? -1 : undefined}
      className={cls}
    >
      {inner}
    </a>
  ) : (
    <div className={cls} aria-hidden={copy || undefined}>
      {inner}
    </div>
  );
}

export default function Clients() {
  return (
    <section aria-labelledby="clients-title" className="relative overflow-hidden pb-4 pt-20 md:pt-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-[70%] -translate-x-1/2 -translate-y-1/3 rounded-full bg-red/10 blur-[100px]" />
      <Reveal className="container">
        <h2 id="clients-title" className="text-center font-display text-xl font-semibold text-white/80 md:text-2xl">
          Businesses we&apos;ve helped grow
        </h2>
      </Reveal>

      <Reveal delay={150} className="relative mt-8">
        <div
          className="overflow-hidden"
          style={{
            maskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
          }}
        >
          <ul className="flex w-max animate-[marquee_56s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center">
            {[0, 1, 2, 3].map((k) =>
              clients.map((c, i) => (
                <li key={`${k}-${c.name}`} className={k ? "motion-reduce:hidden" : ""}>
                  <Item c={c} i={i} copy={k > 0} />
                </li>
              )),
            )}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
