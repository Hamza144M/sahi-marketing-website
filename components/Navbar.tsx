"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo, WhatsappIcon } from "./icons";
import { navLinks } from "@/lib/content";
import { waLink } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navLinks.forEach((l) => { const el = document.querySelector(l.href); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", on); io.disconnect(); };
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}>
      <nav
        aria-label="Main"
        className={`container flex items-center justify-between rounded-full transition-all duration-500 ${scrolled ? "glass-strong px-4 py-2.5 shadow-2xl md:px-5" : "px-5 md:px-8"}`}
      >
        <a href="#home" aria-label="SAHI Marketing Agency home"><Logo className={`transition-all duration-500 ${scrolled ? "h-12 md:h-14" : "h-14 md:h-[76px]"}`} /></a>
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition hover:text-white ${active === l.href ? "bg-white/10 text-white" : "text-white/65"}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary hidden !px-5 !py-2.5 text-sm sm:inline-flex">
            <WhatsappIcon className="h-4 w-4" /> WhatsApp us
          </a>
          <button onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} className="glass grid h-11 w-11 place-items-center rounded-full lg:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div className={`fixed inset-0 top-0 -z-10 bg-ink/95 backdrop-blur-xl transition-all duration-500 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <ul className="container flex h-full flex-col justify-center gap-2">
          {navLinks.map((l, i) => (
            <li key={l.href} style={{ transitionDelay: open ? `${i * 50}ms` : "0ms" }} className={`transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-2 font-display text-4xl font-semibold text-white/85 hover:text-red-ember">
                {l.label}
              </a>
            </li>
          ))}
          <li className="mt-6">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-wa w-full">
              <WhatsappIcon className="h-5 w-5" /> Chat on WhatsApp
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
