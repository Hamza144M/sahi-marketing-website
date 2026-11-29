import { siFacebook, siInstagram, siYoutube, siTiktok, siWhatsapp } from "simple-icons";

type P = { className?: string; title?: string };
const make = (path: string) =>
  function BrandIcon({ className = "h-5 w-5", title }: P) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
        {title && <title>{title}</title>}
        <path d={path} />
      </svg>
    );
  };

export const FacebookIcon = make(siFacebook.path);
export const InstagramIcon = make(siInstagram.path);
export const YoutubeIcon = make(siYoutube.path);
export const TiktokIcon = make(siTiktok.path);
export const WhatsappIcon = make(siWhatsapp.path);

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-red-ember via-red to-red-deep shadow-glow">
        <span className="font-display text-xl font-bold leading-none">S</span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[19px] font-bold tracking-tight">SAHI</span>
        <span className="mt-1 text-[10.5px] font-medium tracking-[0.18em] text-white/55">MARKETING AGENCY</span>
      </span>
    </span>
  );
}
