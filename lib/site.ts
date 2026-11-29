export const site = {
  name: "SAHI MARKETING AGENCY",
  shortName: "Sahi Marketing",
  // Set NEXT_PUBLIC_SITE_URL to your real domain before launch (used for SEO, sitemap, Open Graph).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sahimarketing.netlify.app",
  description:
    "Facebook Ads specialists for small and local businesses. SAHI MARKETING AGENCY runs Facebook, Instagram, YouTube and TikTok ads, AI video and lead generation that brings in WhatsApp enquiries.",
  whatsappDisplay: "+92 342 6990105",
  whatsappNumber: "923426990105",
  facebook: "https://www.facebook.com/sahimarketing?mibextid=ZbWKwL",
  instagram: "https://www.instagram.com/sahimarkeringagency/",
};

export function waLink(message = "Hi SAHI Marketing, I'd like a free consultation for my business.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
