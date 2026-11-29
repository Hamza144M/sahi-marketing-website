import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const dynamic = "force-static";
export const alt = "SAHI MARKETING AGENCY: Facebook Ads and digital marketing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const logo = `data:image/svg+xml;base64,${readFileSync(join(process.cwd(), "public/logo-white.svg")).toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          padding: 72, background: "radial-gradient(circle at 85% 20%, #8F0302 0%, #0D0D0D 55%)", color: "#fff",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={294} height={173} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.02, maxWidth: 950 }}>Grow your business with powerful digital marketing</div>
          <div style={{ fontSize: 30, color: "#FF8A80" }}>Facebook Ads specialists. 3+ years, PKR 7 million spent on Facebook Ads.</div>
        </div>
      </div>
    ),
    size,
  );
}
