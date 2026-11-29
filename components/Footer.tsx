import { FacebookIcon, InstagramIcon, Logo, WhatsappIcon } from "./icons";
import { navLinks, services } from "@/lib/content";
import { site, waLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative mt-12 border-t border-white/10 pb-10 pt-16">
      <div className="container">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo full className="h-24" />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/55">
              Facebook Ads and digital marketing that brings small businesses and local service companies more customers.
            </p>
            <div className="mt-6 flex gap-3">
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook page" className="glass grid h-11 w-11 place-items-center rounded-full transition hover:bg-[#1877F2]"><FacebookIcon className="h-5 w-5" /></a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="glass grid h-11 w-11 place-items-center rounded-full transition hover:bg-gradient-to-br hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF]"><InstagramIcon className="h-5 w-5" /></a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="glass grid h-11 w-11 place-items-center rounded-full transition hover:bg-[#25D366]"><WhatsappIcon className="h-5 w-5" /></a>
            </div>
          </div>
          <nav aria-label="Quick links">
            <h3 className="font-display text-base font-semibold">Quick links</h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-white/55">
              {navLinks.map((l) => <li key={l.href}><a className="transition hover:text-white" href={l.href}>{l.label}</a></li>)}
            </ul>
          </nav>
          <div>
            <h3 className="font-display text-base font-semibold">Services</h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-white/55">
              {services.slice(0, 7).map((s) => <li key={s.title}><a className="transition hover:text-white" href="#services">{s.title}</a></li>)}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-base font-semibold">Get in touch</h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-white/55">
              <li><a className="transition hover:text-white" href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp: {site.whatsappDisplay}</a></li>
              <li><a className="transition hover:text-white" href={site.facebook} target="_blank" rel="noopener noreferrer">Facebook page</a></li>
              <li><a className="transition hover:text-white" href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a className="transition hover:text-white" href="#contact">Free consultation</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-7 text-sm text-white/40 md:flex-row">
          <p>&copy; {new Date().getFullYear()} SAHI MARKETING AGENCY. All rights reserved.</p>
          <p>Facebook Ads and digital marketing specialists</p>
        </div>
      </div>
    </footer>
  );
}
