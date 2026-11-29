import { MessageCircle, TrendingUp, Users, Wallet, Snowflake } from "lucide-react";
import { FacebookIcon, InstagramIcon, TiktokIcon, WhatsappIcon, YoutubeIcon } from "./icons";
import { waLink } from "@/lib/site";

const chartPts = [8, 14, 12, 22, 19, 30, 34, 31, 44, 48, 58, 63, 72, 80];

function path(pts: number[], w = 520, h = 170) {
  const step = w / (pts.length - 1);
  const y = (v: number) => h - (v / 90) * h;
  let d = `M0 ${y(pts[0])}`;
  for (let i = 1; i < pts.length; i++) {
    const x0 = (i - 1) * step, x1 = i * step;
    const cx = (x0 + x1) / 2;
    d += ` C${cx} ${y(pts[i - 1])} ${cx} ${y(pts[i])} ${x1} ${y(pts[i])}`;
  }
  return d;
}

const line = path(chartPts);

function Dashboard() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* glow */}
      <div className="absolute -inset-10 -z-10 rounded-[3rem] bg-red/30 blur-[90px]" />

      <div className="glass-strong relative overflow-hidden rounded-[28px] p-5 shadow-glow-lg md:p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#1877F2]/15 text-[#4C9AFF]">
              <FacebookIcon className="h-[18px] w-[18px]" />
            </span>
            <div>
              <p className="text-sm font-semibold">Aircon service: Johor Bahru</p>
              <p className="text-xs text-white/50">Click-to-WhatsApp campaign</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Active
          </span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {[
            { icon: Users, label: "Leads", value: "312", delta: "+38%" },
            { icon: Wallet, label: "Cost / lead", value: "RM9.40", delta: "-21%" },
            { icon: TrendingUp, label: "CTR", value: "4.8%", delta: "+1.2" },
          ].map((m) => (
            <div key={m.label} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3">
              <m.icon className="h-4 w-4 text-red-ember" />
              <p className="mt-2 text-[11px] text-white/50">{m.label}</p>
              <p className="font-display text-lg font-semibold leading-tight md:text-xl">{m.value}</p>
              <p className="text-[11px] font-medium text-emerald-300">{m.delta}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-white/[0.07] bg-black/30 p-4">
          <div className="mb-2 flex items-center justify-between text-xs text-white/50">
            <span>Leads per day</span>
            <span>Last 14 days</span>
          </div>
          <svg viewBox="0 0 520 170" className="h-36 w-full overflow-visible" aria-hidden>
            <defs>
              <linearGradient id="fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#E10600" stopOpacity="0.45" />
                <stop offset="1" stopColor="#E10600" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="stroke" x1="0" x2="1">
                <stop offset="0" stopColor="#7A0300" />
                <stop offset="1" stopColor="#FF3D2E" />
              </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75].map((g) => (
              <line key={g} x1="0" x2="520" y1={170 * g} y2={170 * g} stroke="rgba(255,255,255,0.06)" />
            ))}
            <path d={`${line} L520 170 L0 170 Z`} fill="url(#fill)" className="opacity-0 [animation:fadeIn_1s_2s_forwards]" />
            <path d={line} fill="none" stroke="url(#stroke)" strokeWidth="3.5" strokeLinecap="round" className="chart-line" />
            <circle cx="520" cy={170 - (80 / 90) * 170} r="6" fill="#FF3D2E" className="opacity-0 [animation:fadeIn_.4s_3.2s_forwards]" />
          </svg>
        </div>

        <p className="mt-3 text-[11px] text-white/35">Sample dashboard for illustration</p>
      </div>

      {/* Lead notifications */}
      <div className="absolute -bottom-6 -left-4 w-[250px] md:-left-12">
        {[
          { name: "New lead from Skudai", msg: "Hi, can you service 3 units this Saturday?", cls: "" },
          { name: "New lead from Tebrau", msg: "How much for a chemical wash?", cls: "toast-2" },
        ].map((t) => (
          <div key={t.name} className={`toast glass-strong absolute bottom-0 left-0 w-full rounded-2xl p-3.5 opacity-0 shadow-2xl ${t.cls}`}>
            <div className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#25D366] text-white">
                <WhatsappIcon className="h-[18px] w-[18px]" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold">{t.name}</p>
                <p className="mt-0.5 text-xs leading-snug text-white/60">{t.msg}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating social icons */}
      {[
        { Icon: FacebookIcon, cls: "-top-6 -right-3 bg-[#1877F2] animate-float", label: "Facebook" },
        { Icon: InstagramIcon, cls: "top-1/3 -right-8 bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] animate-float-slow [animation-delay:-2s]", label: "Instagram" },
        { Icon: TiktokIcon, cls: "-top-8 left-10 bg-black border border-white/15 animate-float-slow [animation-delay:-4s]", label: "TikTok" },
        { Icon: YoutubeIcon, cls: "bottom-16 -right-6 bg-[#FF0000] animate-float [animation-delay:-3s]", label: "YouTube" },
      ].map(({ Icon, cls, label }) => (
        <span key={label} className={`absolute hidden h-12 w-12 place-items-center rounded-2xl text-white shadow-2xl sm:grid ${cls}`} aria-hidden>
          <Icon className="h-6 w-6" />
        </span>
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="noise relative overflow-hidden pb-24 pt-36 md:pb-32 md:pt-44">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[620px] w-[620px] rounded-full bg-red/25 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-[-20%] left-[-15%] h-[480px] w-[480px] rounded-full bg-red-deep/40 blur-[140px]" />

      <div className="container relative grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="[animation:heroIn_1s_1.2s_both]">
          <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white/80">
            <Snowflake className="h-4 w-4 text-red-ember" />
            Facebook Ads specialists for aircon service businesses
          </p>
          <h1 className="mt-7 text-[2.9rem] font-bold leading-[0.98] sm:text-6xl md:text-7xl xl:text-[5.4rem]" style={{ fontVariationSettings: '"wdth" 85' }}>
            <span className="red-text">Grow your business</span> with powerful digital marketing
          </h1>
          <p className="lead mt-7 max-w-[34rem]">
            Helping businesses generate more customers through Facebook Ads, Instagram Ads, YouTube Ads, TikTok Ads, AI video marketing and lead generation.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={waLink("Hi SAHI Marketing, I'd like to book a free consultation.")} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <MessageCircle className="h-5 w-5" /> Get free consultation
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <WhatsappIcon className="h-5 w-5 text-[#25D366]" /> Chat on WhatsApp
            </a>
          </div>
          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/10 pt-7">
            {[
              ["≈ PKR 10M", "ad spend managed"],
              ["3+ years", "Facebook Ads experience"],
              ["10", "marketing services"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-2xl font-semibold">{v}</dd>
                <dd className="text-sm text-white/50">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="[animation:heroIn_1.1s_1.45s_both]">
          <Dashboard />
        </div>
      </div>
    </section>
  );
}
