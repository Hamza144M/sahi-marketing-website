"use client";
import { useEffect, useState } from "react";

export default function Loader() {
  const [state, setState] = useState<"show" | "hide" | "gone">("show");
  useEffect(() => {
    const t1 = setTimeout(() => setState("hide"), 1100);
    const t2 = setTimeout(() => setState("gone"), 1700);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  if (state === "gone") return null;
  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] grid place-items-center bg-ink transition-opacity duration-500 ${state === "hide" ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <div className="flex flex-col items-center gap-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-white.svg" alt="" width={490} height={288} className="h-auto w-72 animate-[fadeIn_.6s_both] opacity-0" />
        <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
          <div className="h-full origin-left bg-gradient-to-r from-red to-red-ember" style={{ animation: "loaderBar 1s cubic-bezier(.6,.1,.2,1) forwards" }} />
        </div>
      </div>
    </div>
  );
}
