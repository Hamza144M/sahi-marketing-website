"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Clock, Globe, Video } from "lucide-react";
import Reveal from "./Reveal";
import { WhatsappIcon } from "./icons";
import { site, waLink } from "@/lib/site";
import { track } from "@/lib/track";

const cfg = site.booking;
const HOUR = 3_600_000;

type Slot = { at: Date; dayKey: string };

function buildSlots(now: Date, tz: string): Map<string, Slot[]> {
  const offsetMs = cfg.homeUtcOffset * HOUR;
  const keyFmt = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" });
  const earliest = now.getTime() + cfg.minNoticeHours * HOUR;
  // "today" in the agency's time zone
  const home = new Date(now.getTime() + offsetMs);
  const groups = new Map<string, Slot[]>();
  for (let d = 0; d <= cfg.daysAhead; d++) {
    const y = home.getUTCFullYear(), m = home.getUTCMonth(), day = home.getUTCDate() + d;
    const weekday = new Date(Date.UTC(y, m, day)).getUTCDay();
    if (!(cfg.workDays as readonly number[]).includes(weekday)) continue;
    for (let mins = cfg.startHour * 60; mins + cfg.slotMinutes <= cfg.endHour * 60; mins += cfg.slotMinutes) {
      const at = new Date(Date.UTC(y, m, day, 0, mins) - offsetMs);
      if (at.getTime() < earliest) continue;
      const dayKey = keyFmt.format(at);
      if (!groups.has(dayKey)) groups.set(dayKey, []);
      groups.get(dayKey)!.push({ at, dayKey });
    }
  }
  return groups;
}

function gmtLabel(date: Date, tz: string) {
  const part = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "shortOffset" })
    .formatToParts(date)
    .find((p) => p.type === "timeZoneName");
  return part?.value ?? "";
}

export default function BookMeeting() {
  const [now, setNow] = useState<Date | null>(null);
  const [tz, setTz] = useState("UTC");
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [type, setType] = useState<string>(cfg.meetingTypes[0]);
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const daysRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTz(Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC");
    setNow(new Date());
  }, []);

  const groups = useMemo(() => (now ? buildSlots(now, tz) : new Map<string, Slot[]>()), [now, tz]);
  const dayKeys = useMemo(() => [...groups.keys()].slice(0, 12), [groups]);
  const activeDay = day ?? dayKeys[0] ?? null;
  const slots = activeDay ? groups.get(activeDay) ?? [] : [];

  const fmt = (o: Intl.DateTimeFormatOptions, d: Date, zone = tz) => new Intl.DateTimeFormat("en-GB", { timeZone: zone, ...o }).format(d);
  const fmtTime = (d: Date, zone = tz) => new Intl.DateTimeFormat("en-US", { timeZone: zone, hour: "numeric", minute: "2-digit" }).format(d);
  const homeTz = `Etc/GMT${cfg.homeUtcOffset >= 0 ? "-" : "+"}${Math.abs(cfg.homeUtcOffset)}`;

  function scrollDays(dir: number) {
    daysRef.current?.scrollBy({ left: dir * 260, behavior: "smooth" });
  }

  function book() {
    if (!slot) return setError("Pick a time slot first.");
    if (!name.trim()) return setError("Add your name so we know who we're meeting.");
    setError("");
    const msg = [
      "Hi SAHI Marketing, I'd like to book a free meeting.",
      `Date: ${fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" }, slot.at)}`,
      `Time: ${fmtTime(slot.at)} my time (${gmtLabel(slot.at, tz)}) = ${fmtTime(slot.at, homeTz)} ${cfg.homeZoneLabel}`,
      `Meeting: ${type} (${cfg.slotMinutes} min)`,
      `Name: ${name.trim()}`,
      business.trim() && `Business: ${business.trim()}`,
    ].filter(Boolean).join("\n");
    track("generate_lead", { form: "book_meeting", meeting_type: type });
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const chip = "rounded-2xl border px-4 py-3 text-left transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-ember";

  return (
    <section id="book" className="section">
      <div className="container">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <Reveal>
            <p className="kicker">Book a free meeting</p>
            <h2 className="h2 mt-5">Pick a time that suits you</h2>
            <p className="lead mt-6">
              A free {cfg.slotMinutes}-minute call about your business, your goals and how ads can bring you more customers. No obligation.
            </p>
            <ul className="mt-8 space-y-3 text-[15px] text-white/70">
              <li className="flex items-center gap-3"><CalendarDays className="h-5 w-5 text-red-ember" /> Choose a date and a time slot</li>
              <li className="flex items-center gap-3"><WhatsappIcon className="h-5 w-5 text-[#25D366]" /> Send the request on WhatsApp</li>
              <li className="flex items-center gap-3"><Clock className="h-5 w-5 text-red-ember" /> We confirm your slot, usually within the hour</li>
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="glass-strong rounded-[28px] p-5 md:p-8">
              {/* Dates */}
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold">Date</h3>
                <div className="flex gap-2">
                  <button type="button" onClick={() => scrollDays(-1)} aria-label="Earlier dates" className="glass grid h-10 w-10 place-items-center rounded-full hover:bg-white/10"><ChevronLeft className="h-4 w-4" /></button>
                  <button type="button" onClick={() => scrollDays(1)} aria-label="Later dates" className="glass grid h-10 w-10 place-items-center rounded-full hover:bg-white/10"><ChevronRight className="h-4 w-4" /></button>
                </div>
              </div>
              <div ref={daysRef} className="-mx-1 mt-4 flex snap-x gap-2.5 overflow-x-auto px-1 pb-2 [scrollbar-width:none]" role="listbox" aria-label="Available dates">
                {!now &&
                  Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-[76px] w-[84px] shrink-0 animate-pulse rounded-2xl bg-white/[0.05]" />)}
                {dayKeys.map((k) => {
                  const d = groups.get(k)![0].at;
                  const on = k === activeDay;
                  return (
                    <button
                      key={k}
                      type="button"
                      role="option"
                      aria-selected={on}
                      onClick={() => { setDay(k); setSlot(null); }}
                      className={`${chip} w-[84px] shrink-0 snap-start text-center ${on ? "border-red bg-gradient-to-br from-red-ember to-red-deep shadow-glow" : "border-white/10 bg-white/[0.03] hover:border-white/25"}`}
                    >
                      <span className={`block text-xs ${on ? "text-white/85" : "text-white/50"}`}>{fmt({ weekday: "short" }, d)}</span>
                      <span className="block font-display text-2xl font-semibold leading-tight">{fmt({ day: "numeric" }, d)}</span>
                      <span className={`block text-xs ${on ? "text-white/85" : "text-white/50"}`}>{fmt({ month: "short" }, d)}</span>
                    </button>
                  );
                })}
              </div>

              {/* Times */}
              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold">Time</h3>
                {now && (
                  <p className="flex items-center gap-1.5 text-xs text-white/50">
                    <Globe className="h-3.5 w-3.5" /> Shown in your time ({gmtLabel(now, tz)})
                  </p>
                )}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4" role="listbox" aria-label="Available times">
                {slots.map((s) => {
                  const on = slot?.at.getTime() === s.at.getTime();
                  return (
                    <button
                      key={s.at.toISOString()}
                      type="button"
                      role="option"
                      aria-selected={on}
                      onClick={() => setSlot(s)}
                      className={`rounded-xl border py-2.5 text-sm font-semibold tabular-nums transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-ember ${on ? "border-red bg-red text-white shadow-glow" : "border-white/10 bg-white/[0.03] text-white/80 hover:border-red/50 hover:text-white"}`}
                    >
                      {fmtTime(s.at)}
                    </button>
                  );
                })}
                {now && slots.length === 0 && <p className="col-span-full text-sm text-white/50">No free slots on this day. Pick another date.</p>}
              </div>

              {/* Meeting type */}
              <h3 className="mt-6 font-display text-lg font-semibold">Meeting type</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {cfg.meetingTypes.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setType(m)}
                    aria-pressed={type === m}
                    className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${type === m ? "border-red bg-red/15 text-white" : "border-white/10 text-white/65 hover:border-white/25"}`}
                  >
                    {m === "WhatsApp call" ? <WhatsappIcon className="h-4 w-4" /> : <Video className="h-4 w-4" />} {m}
                  </button>
                ))}
              </div>

              {/* Details */}
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name *" aria-label="Your name" autoComplete="name"
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-base text-white outline-none placeholder:text-white/55 focus:border-red/60 focus:ring-4 focus:ring-red/15" />
                <input value={business} onChange={(e) => setBusiness(e.target.value)} placeholder="Business name" aria-label="Business name" autoComplete="organization"
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-base text-white outline-none placeholder:text-white/55 focus:border-red/60 focus:ring-4 focus:ring-red/15" />
              </div>

              {/* Summary */}
              <div className={`mt-6 rounded-2xl border p-4 text-sm transition ${slot ? "border-red/40 bg-red/10" : "border-white/10 bg-white/[0.02]"}`}>
                {slot ? (
                  <p className="leading-relaxed">
                    <span className="font-semibold">{fmt({ weekday: "long", day: "numeric", month: "long" }, slot.at)}</span> at{" "}
                    <span className="font-semibold">{fmtTime(slot.at)}</span>
                    <span className="text-white/55"> ({fmtTime(slot.at, homeTz)} {cfg.homeZoneLabel}) by {type}</span>
                  </p>
                ) : (
                  <p className="text-white/50">Choose a date and time to see your booking here.</p>
                )}
              </div>
              {error && <p role="alert" className="mt-3 text-sm text-red-ember">{error}</p>}
              {sent && !error && <p role="status" className="mt-3 text-sm text-emerald-300">WhatsApp opened with your booking. Press send there and we&apos;ll confirm your slot.</p>}

              <button type="button" onClick={book} className="btn-primary mt-5 w-full !py-4">
                <WhatsappIcon className="h-5 w-5" /> Book free meeting on WhatsApp
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
