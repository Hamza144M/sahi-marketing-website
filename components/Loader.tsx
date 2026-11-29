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
        <div className="relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-red-ember via-red to-red-deep shadow-glow-lg">
          <span className="font-display text-3xl font-bold">S</span>
          <span className="absolute inset-0 rounded-2xl border border-red animate-pulse-ring" />
        </div>
        <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
          <div className="h-full origin-left bg-gradient-to-r from-red to-red-ember" style={{ animation: "loaderBar 1s cubic-bezier(.6,.1,.2,1) forwards" }} />
        </div>
      </div>
    </div>
  );
}
