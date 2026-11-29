"use client";
import { useEffect, useRef, useState } from "react";

export default function Counter({ to, prefix = "", suffix = "", duration = 1800, decimals = 0, delay = 0 }: { to: number; prefix?: string; suffix?: string; duration?: number; decimals?: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (reduce) return setVal(to);
      const start = performance.now() + delay;
      const tick = (t: number) => {
        const p = Math.max(0, Math.min((t - start) / duration, 1));
        const f = 10 ** decimals;
        setVal(Math.round(to * (1 - Math.pow(1 - p, 4)) * f) / f);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration, decimals, delay]);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{val.toLocaleString("en-MY", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}
    </span>
  );
}
