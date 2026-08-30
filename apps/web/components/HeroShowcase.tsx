"use client";

import React from "react";
import { Sparkles, Command, SlidersHorizontal, ArrowDown, Terminal, Bot } from "lucide-react";
import { Hero3DCanvas } from "./3d/Hero3DCanvas";
import { ChatGPTSimulator } from "./ChatGPTSimulator";
import { soundFX } from "@/lib/sound-fx";
import type { CommandDTO } from "@gptcommand/shared";

interface HeroShowcaseProps {
  featuredCommand?: CommandDTO;
  onOpenPalette: () => void;
  onOpenCustomGPTSetup?: () => void;
}

export function HeroShowcase({
  featuredCommand,
  onOpenPalette,
  onOpenCustomGPTSetup,
}: HeroShowcaseProps) {
  return (
    <section className="relative overflow-hidden pt-10 pb-20 border-b border-white/5 bg-gradient-to-b from-[#090D16] via-[#0D1322] to-[#090D16]">
      {/* 3D Holographic Particles & Exploded Wireframe Canvas */}
      <Hero3DCanvas />

      {/* Background Ambient Glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-[750px] rounded-full bg-gradient-to-tr from-cyan-500/15 via-indigo-500/15 to-transparent blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading & Slash Mode Setup */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>21+ Specialized AI Visual Slash Commands</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Type <span className="font-mono text-cyan-400">/command</span> in ChatGPT, Get{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                Technical AI Masterpieces
              </span>
            </h1>

            <p className="text-base text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Koleksi prompt visual instan untuk ChatGPT DALL-E 3, Midjourney v6 & Flux. Cukup ketik perintah singkat seperti <code className="font-mono text-cyan-300 bg-slate-900/80 px-2 py-0.5 rounded border border-white/5">/anatomy pizza</code> atau <code className="font-mono text-cyan-300 bg-slate-900/80 px-2 py-0.5 rounded border border-white/5">/microscopic coffee</code> untuk transformasi gambar teknis.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              {onOpenCustomGPTSetup && (
                <button
                  onClick={() => {
                    soundFX.playOpenModal();
                    onOpenCustomGPTSetup();
                  }}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-3 text-xs font-bold text-white shadow-xl shadow-cyan-500/25 hover:opacity-95 transition-opacity"
                >
                  <Terminal className="h-4 w-4" />
                  <span>Setup ChatGPT Slash Mode</span>
                </button>
              )}

              <button
                onClick={() => {
                  soundFX.playOpenModal();
                  onOpenPalette();
                }}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3 text-xs font-semibold text-slate-200 hover:bg-slate-800 transition-colors"
              >
                <Command className="h-4 w-4 text-cyan-400" />
                <span>Command Palette (Cmd+K)</span>
              </button>

              <a
                href="#catalog"
                className="flex items-center gap-1.5 rounded-xl border border-white/5 bg-slate-900/40 px-4 py-3 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
              >
                <span>Browse All 21 Commands</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Live Interactive ChatGPT Simulator */}
          <div className="lg:col-span-6">
            <ChatGPTSimulator />
          </div>
        </div>
      </div>
    </section>
  );
}
