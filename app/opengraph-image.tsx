import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "SAHI MARKETING AGENCY: Facebook Ads for aircon businesses in Malaysia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          padding: 72, background: "radial-gradient(circle at 85% 20%, #7A0300 0%, #0D0D0D 55%)", color: "#fff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, fontWeight: 700, letterSpacing: 2 }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: "#E10600", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36 }}>S</div>
          SAHI MARKETING AGENCY
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.02, maxWidth: 950 }}>Grow your business with powerful digital marketing</div>
          <div style={{ fontSize: 30, color: "#FF8A80" }}>Facebook Ads specialists for aircon service businesses. 3+ years, almost PKR 10M ad spend managed.</div>
        </div>
      </div>
    ),
    size,
  );
}
