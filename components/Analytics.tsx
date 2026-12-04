"use client";
import Script from "next/script";
import { useEffect } from "react";
import { site } from "@/lib/site";
import { track } from "@/lib/track";

/**
 * Google Tag Manager + automatic tracking of WhatsApp, Facebook and Instagram link clicks.
 * Events pushed to the dataLayer: whatsapp_click, social_click (with link_location).
 */
export default function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const location = a.closest("section")?.id || (a.closest("header") ? "header" : a.closest("footer") ? "footer" : "floating_button");
      if (href.includes("wa.me/")) track("whatsapp_click", { link_location: location });
      else if (href.includes("facebook.com") || href.includes("instagram.com")) track("social_click", { link_url: href, link_location: location });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!site.gtmId) return null;
  return (
    <Script id="gtm" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${site.gtmId}');`}
    </Script>
  );
}
