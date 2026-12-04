"use client";
import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import Reveal from "./Reveal";
import { FacebookIcon, InstagramIcon, WhatsappIcon } from "./icons";
import { site, waLink } from "@/lib/site";
import { track } from "@/lib/track";

const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name", required: true },
  { name: "business", label: "Business name", type: "text", autoComplete: "organization", required: false },
  { name: "phone", label: "Phone / WhatsApp", type: "tel", autoComplete: "tel", required: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", required: false },
] as const;

export default function Contact() {
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!data.name?.trim() || !data.phone?.trim()) {
      setError("Add your name and phone number so we can reach you.");
      return;
    }
    setError("");
    const msg = [
      "Hi SAHI Marketing, I'd like a free consultation.",
      `Name: ${data.name}`,
      data.business && `Business: ${data.business}`,
      `Phone: ${data.phone}`,
      data.email && `Email: ${data.email}`,
      data.message && `Message: ${data.message}`,
    ].filter(Boolean).join("\n");
    track("generate_lead", { form: "contact" });
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const input =
    "peer w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 pb-2.5 pt-6 text-[15px] text-white outline-none transition placeholder-transparent focus:border-red/60 focus:bg-white/[0.07] focus:ring-4 focus:ring-red/15";
  const label =
    "pointer-events-none absolute left-4 top-2 text-xs text-white/50 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-[15px] peer-focus:top-2 peer-focus:text-xs peer-focus:text-red-ember";

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="relative overflow-hidden rounded-[36px] border border-red/25 bg-gradient-to-br from-red-deep/50 via-carbon to-ink p-6 md:p-14">
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-[400px] w-[400px] rounded-full bg-red/30 blur-[120px]" />
          <div className="relative grid gap-12 lg:grid-cols-2">
            <Reveal>
              <p className="kicker">Contact</p>
              <h2 className="h2 mt-5">Ready for more customers? Let&apos;s talk.</h2>
              <p className="lead mt-6 max-w-md">The fastest way to reach us is WhatsApp. Tell us about your business and we&apos;ll send a free plan.</p>

              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-wa mt-9 w-full !py-5 text-lg sm:w-auto sm:!px-9">
                <WhatsappIcon className="h-6 w-6" /> Chat on WhatsApp: {site.whatsappDisplay}
              </a>

              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
                <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/70 transition hover:text-white">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#1877F2]"><FacebookIcon className="h-5 w-5" /></span>
                  Follow us on Facebook
                </a>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/70 transition hover:text-white">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF]"><InstagramIcon className="h-5 w-5" /></span>
                  Follow us on Instagram
                </a>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <form onSubmit={onSubmit} noValidate className="glass-strong rounded-[28px] p-6 md:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  {fields.map((f) => (
                    <div key={f.name} className="relative">
                      <input id={f.name} name={f.name} type={f.type} autoComplete={f.autoComplete} required={f.required} placeholder={f.label} className={input} />
                      <label htmlFor={f.name} className={label}>{f.label}{f.required && " *"}</label>
                    </div>
                  ))}
                  <div className="relative sm:col-span-2">
                    <textarea id="message" name="message" rows={4} placeholder="Message" className={`${input} resize-none`} />
                    <label htmlFor="message" className={label}>How can we help?</label>
                  </div>
                </div>
                {error && <p role="alert" className="mt-4 text-sm text-red-ember">{error}</p>}
                {sent && !error && <p role="status" className="mt-4 text-sm text-emerald-300">WhatsApp opened with your details. Press send there to reach us.</p>}
                <button type="submit" className="btn-primary mt-6 w-full !py-4">
                  <Send className="h-5 w-5" /> Send via WhatsApp
                </button>
                <p className="mt-3 text-center text-xs text-white/55">Your details open in WhatsApp, ready to send. Nothing is stored on this site.</p>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
