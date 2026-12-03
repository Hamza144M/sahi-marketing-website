const items = ["Facebook Ads", "Instagram Ads", "YouTube Ads", "TikTok Ads", "AI Video", "Lead Generation", "Page Growth", "Video Marketing", "Social Media", "Website Design", "Google Business Profile"];

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-carbon/60 py-5" aria-hidden>
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-2xl font-semibold text-white/45 md:text-3xl">
            {t}<span className="h-2 w-2 rounded-full bg-red" />
          </span>
        ))}
      </div>
    </div>
  );
}
