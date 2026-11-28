"use client";

import React, { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let hoverMode: "default" | "pointer" | "card" = "default";
    let isDown = false;
    let rafId = 0;

    const updateRingStyle = () => {
      const baseScale = isDown
        ? 0.8
        : hoverMode === "card"
        ? 1.85
        : hoverMode === "pointer"
        ? 1.5
        : 1;

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${baseScale})`;

      if (hoverMode === "pointer") {
        ring.style.borderColor = "#8B1E24";
        ring.style.backgroundColor = "rgba(139, 30, 36, 0.10)";
      } else if (hoverMode === "card") {
        ring.style.borderColor = "#d97706";
        ring.style.backgroundColor = "rgba(245, 158, 11, 0.10)";
      } else {
        ring.style.borderColor = "rgba(139, 30, 36, 0.55)";
        ring.style.backgroundColor = "transparent";
      }
    };

    const tick = () => {
      // Smooth spring lerp (0.18 = silky smooth trailing like huzair.si)
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${
        isDown ? 1.3 : hoverMode === "pointer" ? 0.6 : 1
      })`;

      updateRingStyle();
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
        document.body.classList.add("custom-cursor-active");
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest("a, button, input, select, [role='button']")) {
        hoverMode = "pointer";
      } else if (target.closest("article")) {
        hoverMode = "card";
      } else {
        hoverMode = "default";
      }
    };

    const onDown = () => {
      isDown = true;
    };

    const onUp = () => {
      isDown = false;
    };

    const onLeave = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        style={{ opacity: 0, willChange: "transform" }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-9 w-9 rounded-full border-2 border-[#8B1E24]/60 transition-[border-color,background-color] duration-200"
      />
      <div
        ref={dotRef}
        style={{ opacity: 0, willChange: "transform" }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 rounded-full border border-white bg-[#8B1E24] shadow-sm"
      />
    </>
  );
}
