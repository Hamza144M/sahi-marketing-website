"use client";
import type { ReactNode, MouseEvent } from "react";

/** Card wrapper with a red spotlight that follows the cursor. */
export default function Spotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={onMove} className={`spot ${className}`}>
      {children}
    </div>
  );
}
