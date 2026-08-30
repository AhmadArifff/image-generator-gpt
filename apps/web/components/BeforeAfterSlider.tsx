"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { SlidersHorizontal, Eye } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImageUrl: string;
  afterImageUrl: string;
  beforeLabel?: string;
  afterLabel?: string;
  aspectRatio?: string;
  className?: string;
}

export function BeforeAfterSlider({
  beforeImageUrl,
  afterImageUrl,
  beforeLabel = "Original",
  afterLabel = "AI Generated",
  className = ""
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [isPeeking, setIsPeeking] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  }, [isDragging, handleMove]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  }, [isDragging, handleMove]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      setSliderPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === "ArrowRight") {
      setSliderPosition((prev) => Math.min(100, prev + 5));
    }
  };

  const activePosition = isPeeking ? 0 : sliderPosition;

  return (
    <div
      ref={containerRef}
      className={`relative select-none overflow-hidden rounded-2xl border border-white/10 bg-slate-950 shadow-2xl ${className}`}
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={() => setIsDragging(true)}
    >
      {/* Container aspect ratio */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {/* AFTER Image (Full background) */}
        <div className="absolute inset-0 h-full w-full">
          <Image
            src={afterImageUrl}
            alt={afterLabel}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
          <div className="absolute top-3 right-3 z-10 rounded-full bg-slate-950/80 px-2.5 py-1 text-[11px] font-semibold text-cyan-400 backdrop-blur-md border border-cyan-500/30">
            {afterLabel}
          </div>
        </div>

        {/* BEFORE Image (Clipped overlay) */}
        <div
          className="absolute inset-0 h-full w-full overflow-hidden"
          style={{ clipPath: `polygon(0 0, ${activePosition}% 0, ${activePosition}% 100%, 0 100%)` }}
        >
          <Image
            src={beforeImageUrl}
            alt={beforeLabel}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
          <div className="absolute top-3 left-3 z-10 rounded-full bg-slate-950/80 px-2.5 py-1 text-[11px] font-semibold text-slate-300 backdrop-blur-md border border-white/20">
            {beforeLabel}
          </div>
        </div>

        {/* Slider Divider Line */}
        {!isPeeking && (
          <div
            className="absolute top-0 bottom-0 z-20 w-0.5 bg-gradient-to-b from-cyan-400 via-white to-indigo-500 shadow-[0_0_12px_rgba(6,182,212,0.8)]"
            style={{ left: `${sliderPosition}%` }}
          >
            {/* Draggable Handle */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Comparison slider"
              aria-valuenow={Math.round(sliderPosition)}
              aria-valuemin={0}
              aria-valuemax={100}
              onKeyDown={handleKeyDown}
              className="absolute top-1/2 -left-5 h-10 w-10 -translate-y-1/2 cursor-ew-resize rounded-full bg-slate-900/90 border-2 border-cyan-400 flex items-center justify-center shadow-xl shadow-cyan-500/40 backdrop-blur-lg hover:scale-110 active:scale-95 transition-transform"
            >
              <SlidersHorizontal className="h-4 w-4 text-cyan-400 rotate-90" />
            </div>
          </div>
        )}

        {/* Peek Button (Quick toggle to view original) */}
        <button
          type="button"
          onMouseDown={(e) => {
            e.stopPropagation();
            setIsPeeking(true);
          }}
          onMouseUp={(e) => {
            e.stopPropagation();
            setIsPeeking(false);
          }}
          onTouchStart={(e) => {
            e.stopPropagation();
            setIsPeeking(true);
          }}
          onTouchEnd={(e) => {
            e.stopPropagation();
            setIsPeeking(false);
          }}
          className="absolute bottom-3 right-3 z-30 flex items-center gap-1.5 rounded-full bg-slate-900/85 px-3 py-1.5 text-xs font-medium text-slate-200 border border-white/15 backdrop-blur-md hover:bg-slate-800 transition-colors"
          title="Hold to peek original image"
        >
          <Eye className="h-3.5 w-3.5 text-cyan-400" />
          <span>Hold to Peek</span>
        </button>
      </div>
    </div>
  );
}
