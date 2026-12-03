import { Bot, CalendarCheck, Clapperboard, Heart, MapPin, Megaphone, MonitorSmartphone, Rocket, Target } from "lucide-react";
import type { ReactNode } from "react";
import Reveal from "./Reveal";
import Spotlight from "./Spotlight";
import { FacebookIcon, InstagramIcon, TiktokIcon, YoutubeIcon, WhatsappIcon } from "./icons";
import { services, type ServiceIcon } from "@/lib/content";
import { waLink } from "@/lib/site";

const icons: Record<ServiceIcon, ReactNode> = {
  facebook: <FacebookIcon className="h-6 w-6" />,
  instagram: <InstagramIcon className="h-6 w-6" />,
  youtube: <YoutubeIcon className="h-6 w-6" />,
  tiktok: <TiktokIcon className="h-6 w-6" />,
  growth: <Rocket className="h-6 w-6" />,
  likes: <Heart className="h-6 w-6" />,
  ai: <Bot className="h-6 w-6" />,
  video: <Clapperboard className="h-6 w-6" />,
  leads: <Target className="h-6 w-6" />,
  social: <Megaphone className="h-6 w-6" />,
  manage: <CalendarCheck className="h-6 w-6" />,
  web: <MonitorSmartphone className="h-6 w-6" />,
  gmb: <MapPin className="h-6 w-6" />,
};

export default function Services() {
  const [featured, ...rest] = services;
  return (
    <section id="services" className="section overflow-x-clip">
      <div className="pointer-events-none absolute left-1/2 top-40 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-red/10 blur-[140px]" />
      <div className="container relative">
        <Reveal className="max-w-3xl">
          <p className="kicker">Services</p>
          <h2 className="h2 mt-5">Everything you need to get found, trusted and booked</h2>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Reveal className="md:col-span-2 lg:row-span-2">
            <Spotlight className="h-full overflow-hidden rounded-[28px] border border-red/30 bg-gradient-to-br from-red-deep/60 via-carbon to-ink p-8 md:p-10">
              <div className="flex h-full flex-col">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#1877F2] text-white shadow-2xl">{icons[featured.icon]}</span>
                <h3 className="mt-8 text-4xl font-semibold md:text-5xl">{featured.title}</h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-white/70">{featured.body}</p>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
                  {["Lead ads", "Click-to-WhatsApp", "Retargeting", "Area targeting"].map((t) => (
                    <span key={t} className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/75">{t}</span>
                  ))}
                </div>
                <a href={waLink("Hi SAHI Marketing, I'm interested in Facebook Ads for my business.")} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8 self-start">
                  <WhatsappIcon className="h-5 w-5" /> Ask about Facebook Ads
                </a>
              </div>
            </Spotlight>
          </Reveal>

          {rest.map((s, i) => (
            <Reveal
              key={s.title}
              delay={(i % 3) * 80}
              className={s.icon === "ai" || s.icon === "leads" ? "lg:col-span-2" : ""}
            >
              <Spotlight className="glass group h-full rounded-[28px] p-7 transition duration-500 hover:-translate-y-1 hover:border-white/20">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.06] text-red-ember transition duration-500 group-hover:bg-red group-hover:text-white">
                  {icons[s.icon]}
                </span>
                <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-white/60">{s.body}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
