"use client";
import { useRef, type ReactNode, type PointerEvent } from "react";

/** Gentle 3D tilt that follows the pointer. Disabled for reduced motion and touch. */
export default function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1200px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "perspective(1200px) rotateY(0) rotateX(0)";
  };
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`transition-transform duration-300 ease-out [transform-style:preserve-3d] ${className}`}>
      {children}
    </div>
  );
}
