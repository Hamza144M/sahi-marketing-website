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

export function Logo({ className = "h-12", full = false }: { className?: string; full?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={full ? "/logo-white.svg" : "/logo-nav.svg"}
      alt="Sahi Marketing"
      width={full ? 490 : 490}
      height={full ? 288 : 262}
      className={`w-auto ${className}`}
      fetchPriority={full ? "auto" : "high"}
      decoding="async"
    />
  );
}
