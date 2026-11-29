import { BadgeCheck, Store, Target, Timer } from "lucide-react";
import Reveal from "./Reveal";
import Counter from "./Counter";

const highlights = [
  { icon: Timer, value: <Counter to={3} suffix="+" />, label: "Years of experience" },
  { icon: Target, value: <Counter to={10} prefix="≈PKR " suffix="M" />, label: "Ad spend managed (almost PKR 10 million)" },
  { icon: BadgeCheck, value: "Facebook Ads", label: "Specialist agency" },
  { icon: Store, value: "Local", label: "Service business experts" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container grid gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="kicker">About us</p>
          <h2 className="h2 mt-5">Paid ads that fill your schedule, not just your feed</h2>
        </Reveal>
        <Reveal delay={120} className="space-y-5 self-end">
          <p className="lead">
            SAHI MARKETING AGENCY is a professional digital marketing agency helping businesses win more customers through paid advertising and AI-powered marketing.
          </p>
          <p className="lead">
            We are a Facebook Ads agency for small businesses and local service companies, running campaigns for clients in Malaysia, the UAE, Saudi Arabia and Pakistan. We know what makes a customer stop scrolling and send a message, and we build every campaign around that moment.
          </p>
        </Reveal>
      </div>

      <div className="container mt-16 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {highlights.map((h, i) => (
          <Reveal key={h.label} delay={i * 90}>
            <div className="glass group h-full rounded-3xl p-6 transition duration-500 hover:border-red/40 md:p-7">
              <h.icon className="h-6 w-6 text-red-ember transition duration-500 group-hover:scale-110" />
              <p className="mt-8 font-display text-[1.6rem] font-semibold sm:text-3xl md:text-[2.6rem] md:leading-none">{h.value}</p>
              <p className="mt-2 text-sm text-white/55">{h.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
