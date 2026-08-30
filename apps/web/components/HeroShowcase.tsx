"use client";

import React from "react";
import { Sparkles, Command, SlidersHorizontal, ArrowDown } from "lucide-react";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import type { CommandDTO } from "@gptcommand/shared";

interface HeroShowcaseProps {
  featuredCommand?: CommandDTO;
  onOpenPalette: () => void;
}

export function HeroShowcase({ featuredCommand, onOpenPalette }: HeroShowcaseProps) {
  const defaultBefore = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&auto=format&fit=crop&q=80";
  const defaultAfter = "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1000&auto=format&fit=crop&q=80";

  return (
    <section className="relative overflow-hidden pt-12 pb-20 border-b border-white/5 bg-gradient-to-b from-[#090D16] via-[#0D1322] to-[#090D16]">
      {/* Background Ambient Glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-[700px] rounded-full bg-gradient-to-tr from-cyan-500/15 via-indigo-500/15 to-transparent blur-3xl" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>Explore 21+ Built-in Specialized AI Commands</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Transform Standard Photos into{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                Technical AI Masterpieces
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Katalog prompt command instan untuk ChatGPT DALL-E 3, Midjourney v6, & Flux. Bandingkan foto referensi biasa dengan hasil transformasi visual kompleks dalam 1 klik.
            </p>

            {/* Quick Command Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-2">
              {[
                "/explodedview",
                "/anatomy",
                "/blueprint",
                "/xray",
                "/cutaway",
                "/ingredientexplosion"
              ].map((cmd) => (
                <button
                  key={cmd}
                  onClick={onOpenPalette}
                  className="rounded-lg border border-white/10 bg-slate-900/80 px-2.5 py-1 text-xs font-mono font-medium text-slate-300 hover:border-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onOpenPalette}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-cyan-500/25 hover:opacity-95 transition-opacity"
              >
                <Command className="h-4 w-4" />
                <span>Open Command Palette (Cmd+K)</span>
              </button>

              <a
                href="#catalog"
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800 transition-colors"
              >
                <span>Browse Catalog</span>
                <ArrowDown className="h-4 w-4 text-cyan-400" />
              </a>
            </div>
          </div>

          {/* Right Showcase Slider */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl p-2 bg-gradient-to-b from-white/15 via-white/5 to-transparent shadow-2xl backdrop-blur-xl">
              <BeforeAfterSlider
                beforeImageUrl={featuredCommand?.beforeImageUrl || defaultBefore}
                afterImageUrl={featuredCommand?.afterImageUrl || defaultAfter}
                beforeLabel="Input Reference"
                afterLabel={featuredCommand?.commandKey || "/explodedview"}
                className="shadow-2xl"
              />
            </div>
            <div className="mt-3 text-center">
              <span className="text-xs text-slate-400 flex items-center justify-center gap-1.5">
                <SlidersHorizontal className="h-3.5 w-3.5 text-cyan-400" />
                Drag slider to compare Before (Normal) vs After (AI Generated)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
