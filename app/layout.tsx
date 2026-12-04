import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/manrope";
import "./globals.css";
import { site } from "@/lib/site";
import Analytics from "@/components/Analytics";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Facebook Ads Agency & Digital Marketing | SAHI Marketing Agency",
    template: "%s | SAHI MARKETING AGENCY",
  },
  description: site.description,
  keywords: [
    "Facebook Ads agency",
    "Facebook Ads Malaysia",
    "Facebook Ads Pakistan",
    "Facebook Ads Dubai",
    "WhatsApp lead ads",
    "aircon marketing Malaysia",
    "local business marketing",
    "digital marketing agency",
    "Instagram Ads",
    "TikTok Ads",
    "YouTube Ads",
    "AI video creation",
    "lead generation Malaysia",
    "social media marketing",
    "social media management",
    "website design",
    "Google Business Profile",
    "GMB listing",
  ],
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  category: "marketing",
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: "SAHI Marketing Agency | Facebook Ads that bring WhatsApp leads",
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "SAHI Marketing Agency | Facebook Ads that bring WhatsApp leads",
    description: site.description,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0D0D0D",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/logo.svg`,
      image: `${site.url}/opengraph-image`,
      description: site.description,
      telephone: site.whatsappDisplay,
      sameAs: [site.facebook, site.instagram],
      areaServed: ["Malaysia", "Pakistan", "United Arab Emirates", "Saudi Arabia"].map((name) => ({ "@type": "Country", name })),
      slogan: "Connecting clients with creativity",
      knowsAbout: services.map((s) => s.title),
      contactPoint: {
        "@type": "ContactPoint",
        telephone: site.whatsappDisplay,
        contactType: "sales",
        availableLanguage: ["English", "Malay", "Urdu"],
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital marketing services",
        itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.body } })),
      },
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, publisher: { "@id": `${site.url}/#organization` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {site.gtmId && (
          <noscript>
            <iframe src={`https://www.googletagmanager.com/ns.html?id=${site.gtmId}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" />
          </noscript>
        )}
        <a href="#main" className="skip-link btn-primary !py-2 text-sm">Skip to content</a>
        {children}
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
