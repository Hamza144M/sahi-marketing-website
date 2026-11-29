import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/manrope";
import "./globals.css";
import { site } from "@/lib/site";
import { faqs, services } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "SAHI MARKETING AGENCY | Facebook Ads for Aircon Service Businesses in Malaysia",
    template: "%s | SAHI MARKETING AGENCY",
  },
  description: site.description,
  keywords: [
    "Facebook Ads Malaysia",
    "aircon marketing Malaysia",
    "aircon service leads",
    "digital marketing agency",
    "Instagram Ads",
    "TikTok Ads",
    "YouTube Ads",
    "AI video creation",
    "lead generation Malaysia",
    "social media marketing",
  ],
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: "SAHI MARKETING AGENCY | Grow your business with powerful digital marketing",
    description: site.description,
    locale: "en_MY",
  },
  twitter: {
    card: "summary_large_image",
    title: "SAHI MARKETING AGENCY",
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
      logo: `${site.url}/icon.svg`,
      image: `${site.url}/opengraph-image`,
      description: site.description,
      telephone: site.whatsappDisplay,
      sameAs: [site.facebook],
      areaServed: [{ "@type": "Country", name: "Malaysia" }, "Worldwide"],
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
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
