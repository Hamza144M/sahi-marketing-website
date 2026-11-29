"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Animated number. The real value is in the HTML from the start (good for Google and
 * for visitors without JavaScript); the count-up only plays once the number scrolls into view.
 */
export default function Counter({
  to, prefix = "", suffix = "", duration = 1800, decimals = 0, delay = 0,
}: { to: number; prefix?: string; suffix?: string; duration?: number; decimals?: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setVal(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now() + delay;
      const f = 10 ** decimals;
      const tick = (t: number) => {
        const p = Math.max(0, Math.min((t - start) / duration, 1));
        setVal(Math.round(to * (1 - Math.pow(1 - p, 4)) * f) / f);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration, decimals, delay]);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{val.toLocaleString("en-MY", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}
    </span>
  );
}
