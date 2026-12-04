"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/src/lib/cn";

interface DragMarqueeProps {
  children: React.ReactNode;
  speed?: number; // pixels per second
  direction?: "left" | "right";
  gap?: number;
  fade?: boolean;
  pauseOnHover?: boolean;
  className?: string;
}

export function DragMarquee({
  children,
  speed = 36,
  direction = "left",
  gap = 0,
  fade = false,
  pauseOnHover = false,
  className,
}: DragMarqueeProps) {
  const hasChildren = React.Children.count(children) > 0;
  const [cloneCount, setCloneCount] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);
  const itemGap = Math.max(0, gap);

  const state = useRef({
    offset: 0,
    setWidth: 0,
    isDragging: false,
    isHovered: false,
    lastX: 0,
    lastMoveTime: 0,
    velocity: 0,
    lastRafTime: 0,
  });

  const applyTransform = (rawOffset: number) => {
    const s = state.current;
    const track = trackRef.current;
    if (!track || s.setWidth <= 0) return;

    // Exact modulo wrap into [-setWidth, 0)
    const wrapped = ((rawOffset % s.setWidth) + s.setWidth) % s.setWidth - s.setWidth;
    s.offset = wrapped;
    track.style.transform = `translate3d(${wrapped.toFixed(2)}px, 0, 0)`;
  };

  useEffect(() => {
    const firstSet = firstSetRef.current;
    const container = containerRef.current;
    if (!firstSet || !container) return;

    const measure = () => {
      const width = firstSet.getBoundingClientRect().width + itemGap;
      if (width > 0) {
        const requiredClones = Math.max(
          1,
          Math.ceil(container.clientWidth / width),
        );
        setCloneCount((current) =>
          current === requiredClones ? current : requiredClones,
        );

        const prevWidth = state.current.setWidth;
        state.current.setWidth = width;
        if (prevWidth === 0) {
          state.current.offset = direction === "right" ? -width : 0;
        }
        applyTransform(state.current.offset);
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(firstSet);
    observer.observe(container);
    return () => observer.disconnect();
  }, [direction, children, itemGap]);

  useEffect(() => {
    let rafId = 0;
    state.current.lastRafTime = performance.now();

    const step = (now: number) => {
      const s = state.current;
      const dt = Math.min((now - s.lastRafTime) / 1000, 0.05);
      s.lastRafTime = now;

      if (!s.isDragging && !(pauseOnHover && s.isHovered) && s.setWidth > 0) {
        const dirSign = direction === "left" ? -1 : 1;
        let nextOffset = s.offset + dirSign * speed * dt;

        if (Math.abs(s.velocity) > 1) {
          nextOffset += s.velocity * dt;
          // Smooth exponential friction
          s.velocity *= Math.exp(-6 * dt);
        } else {
          s.velocity = 0;
        }

        applyTransform(nextOffset);
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [direction, speed, pauseOnHover]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    const s = state.current;
    s.isDragging = true;
    s.lastX = e.clientX;
    s.lastMoveTime = performance.now();
    s.velocity = 0;

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture isn't active
    }

    if (containerRef.current) {
      containerRef.current.dataset.dragging = "true";
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (!s.isDragging) return;

    const now = performance.now();
    const dtMs = Math.max(now - s.lastMoveTime, 4);
    const dx = e.clientX - s.lastX;

    s.lastX = e.clientX;
    s.lastMoveTime = now;

    // Instantaneous velocity in px/sec (clamped for stability)
    const instantVx = (dx / dtMs) * 1000;
    const clampedVx = Math.max(-2400, Math.min(2400, instantVx));
    s.velocity = s.velocity * 0.4 + clampedVx * 0.6;

    // Apply movement immediately for 1:1 pointer response
    applyTransform(s.offset + dx);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (!s.isDragging) return;

    s.isDragging = false;
    if (containerRef.current) {
      containerRef.current.dataset.dragging = "false";
    }

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }
  };

  return (
    <div
      ref={containerRef}
      data-dragging="false"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onMouseEnter={() => {
        state.current.isHovered = true;
      }}
      onMouseLeave={() => {
        state.current.isHovered = false;
      }}
      className={cn(
        "relative w-full overflow-hidden touch-pan-y cursor-grab data-[dragging=true]:cursor-grabbing",
        className
      )}
      style={
        fade
          ? {
              maskImage:
                "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
            }
          : undefined
      }
    >
      <div
        ref={trackRef}
        className="flex w-max will-change-transform"
        style={{ gap: `${itemGap}px`, transform: "translate3d(0px, 0, 0)" }}
      >
        <div ref={firstSetRef} className="flex shrink-0" style={{ gap: `${itemGap}px` }}>
          {children}
        </div>
        {hasChildren &&
          Array.from({ length: cloneCount }, (_, index) => (
            <div
              key={`marquee-clone-${index}`}
              className="flex shrink-0"
              style={{ gap: `${itemGap}px` }}
              aria-hidden="true"
            >
              {children}
            </div>
          ))}
      </div>
    </div>
  );
}