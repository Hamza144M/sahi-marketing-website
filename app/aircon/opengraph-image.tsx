import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Facebook Ads for aircon businesses in Malaysia: 1,868 WhatsApp enquiries at about RM6 each";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg, #0B1F3A 0%, #123761 100%)", color: "#fff" }}>
        <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "#7FC8EC", letterSpacing: 2 }}>SAHI MARKETING AGENCY</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, maxWidth: 980 }}>More aircon bookings on WhatsApp, from Facebook Ads</div>
          <div style={{ display: "flex", fontSize: 34, color: "#C9DCEC" }}>1,868 WhatsApp enquiries for a Johor Bahru aircon business at about RM6 each</div>
        </div>
        <div style={{ display: "flex", alignSelf: "flex-start", background: "#25D366", color: "#062A17", fontSize: 30, fontWeight: 800, padding: "16px 32px", borderRadius: 999 }}>Get your free ad plan on WhatsApp</div>
      </div>
    ),
    size,
  );
}
