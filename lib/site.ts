export const site = {
  name: "SAHI MARKETING AGENCY",
  shortName: "Sahi Marketing",
  // Set NEXT_PUBLIC_SITE_URL to your real domain before launch (used for SEO, sitemap, Open Graph).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sahimarketing.agency",
  description:
    "Facebook Ads agency for local businesses. Facebook, Instagram, TikTok & YouTube ads that bring WhatsApp leads in Malaysia, UAE, Saudi Arabia & Pakistan.",
  whatsappDisplay: "+92 342 6990105",
  whatsappNumber: "923426990105",
  facebook: "https://www.facebook.com/sahimarketing?mibextid=ZbWKwL",
  instagram: "https://www.instagram.com/sahimarkeringagency/",
  // Google Tag Manager container (visitor analytics). Set to "" to turn tracking off.
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-5DVHNHS6",
  // Meta (Facebook) Pixel ID, e.g. "1234567890". Leave "" until you have it.
  // When set, every WhatsApp button click also fires fbq("track", "Contact").
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
  // Free meeting booking. Hours are in your own time zone (Pakistan, UTC+5).
  // Visitors see the slots converted to their local time automatically.
  booking: {
    homeZoneLabel: "Pakistan time",
    homeUtcOffset: 5, // hours ahead of UTC
    workDays: [1, 2, 3, 4, 5, 6], // 0 = Sunday ... 6 = Saturday
    startHour: 10, // first slot 10:00
    endHour: 19, // last slot ends 19:00
    slotMinutes: 30,
    daysAhead: 14,
    minNoticeHours: 2,
    meetingTypes: ["WhatsApp call", "Google Meet", "Zoom"],
  },
};

export function waLink(message = "Hi SAHI Marketing, I'd like a free consultation for my business.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
