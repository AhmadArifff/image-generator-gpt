"use client";

import React, { useState } from "react";
import { Send, Sparkles, Terminal, Copy, Check, Bot, User, RefreshCw, SlidersHorizontal } from "lucide-react";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { soundFX } from "@/lib/sound-fx";
import { toast } from "sonner";

interface SimulationPreset {
  command: string;
  subject: string;
  responseDesc: string;
  beforeUrl: string;
  afterUrl: string;
  fullPrompt: string;
}

const PRESETS: SimulationPreset[] = [
  {
    command: "/anatomy",
    subject: "pizza",
    responseDesc: "Here is the technical exploded anatomy breakdown of a pepperoni pizza, showing separated floating layers with neat fine-line callout pointer labels.",
    beforeUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000&auto=format&fit=crop&q=80",
    afterUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000&auto=format&fit=crop&q=80",
    fullPrompt: "Technical scientific exploded anatomy breakdown diagram of Pizza, clean white laboratory background, separated floating layers with neat fine-line callout pointer labels (Fresh Basil, Melted Cheese, Crispy Pepperoni, San Marzano Sauce, Crust), isometric cross-section, studio lighting, hyper-detailed 8k render."
  },
  {
    command: "/microscopic",
    subject: "coffee bean",
    responseDesc: "Generated 50,000x colorized Scanning Electron Microscope (SEM) imaging of a roasted coffee bean, revealing micro-crystalline oil pores and cellular nanostructures.",
    beforeUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1000&auto=format&fit=crop&q=80",
    afterUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1000&auto=format&fit=crop&q=80",
    fullPrompt: "Colorized scanning electron microscope (SEM) photo of Roasted Coffee Bean, extreme 50,000x magnification showing atomic crystalline surface textures, high depth of field, false-color electron luminescence, scientifically accurate nanostructure."
  },
  {
    command: "/explodedview",
    subject: "mechanical watch",
    responseDesc: "Precision mechanical CAD exploded diagram of automatic wristwatch, with levitating balance springs, escapement wheel gears, and sapphire case.",
    beforeUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&auto=format&fit=crop&q=80",
    afterUrl: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=1000&auto=format&fit=crop&q=80",
    fullPrompt: "Ultra-precise mechanical CAD exploded view diagram of Mechanical Watch, all interior gears, screws, and components levitating in disassembled alignment along axial guide lines, dark blueprint background, isometric technical render."
  },
  {
    command: "/blueprint",
    subject: "racing drone",
    responseDesc: "Vintage cyanotype architectural blueprint schematic of racing drone quadcopter with orthogonal multi-angle orthographic drafting views.",
    beforeUrl: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=1000&auto=format&fit=crop&q=80",
    afterUrl: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=1000&auto=format&fit=crop&q=80",
    fullPrompt: "Vintage architectural cyanotype blueprint schematic of Racing Drone, white grid lines on deep Prussian blue paper, technical drafting annotations, orthogonal multi-angle orthographic views."
  }
];

export function ChatGPTSimulator() {
  const [activePreset, setActivePreset] = useState<SimulationPreset>(PRESETS[0]);
  const [inputText, setInputText] = useState("/anatomy pizza");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSelectPreset = (preset: SimulationPreset) => {
    soundFX.playClick();
    setActivePreset(preset);
    setInputText(`${preset.command} ${preset.subject}`);
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
    }, 600);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    soundFX.playClick();
    const trimmed = inputText.trim().toLowerCase();

    // Match closest preset
    const match = PRESETS.find((p) => trimmed.includes(p.command.toLowerCase())) || PRESETS[0];
    setActivePreset(match);
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
    }, 600);
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(activePreset.fullPrompt);
      setCopied(true);
      soundFX.playCopySuccess();
      toast.success("Full prompt copied for ChatGPT!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy prompt");
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0F172A]/90 p-5 shadow-2xl backdrop-blur-2xl space-y-4">
      {/* Simulator Window Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500/80" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <div className="h-3 w-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-xs font-semibold text-slate-300 ml-2 flex items-center gap-1.5">
            <Bot className="h-3.5 w-3.5 text-cyan-400" />
            ChatGPT Slash Mode Simulator
          </span>
        </div>

        <div className="flex items-center gap-1">
          <span className="rounded bg-cyan-500/10 px-2 py-0.5 text-[10px] font-mono text-cyan-300 border border-cyan-500/20">
            DALL-E 3
          </span>
        </div>
      </div>

      {/* Preset Command Quick Selector */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] text-slate-400 font-medium mr-1">Try command:</span>
        {PRESETS.map((p) => (
          <button
            key={p.command + p.subject}
            onClick={() => handleSelectPreset(p)}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-mono font-medium border transition-all ${
              activePreset.command === p.command
                ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-sm"
                : "bg-slate-900/60 border-white/5 text-slate-400 hover:text-white"
            }`}
          >
            {p.command} {p.subject}
          </button>
        ))}
      </div>

      {/* Chat Messages Simulation Box */}
      <div className="space-y-3 min-h-[340px] flex flex-col justify-start">
        {/* User Prompt Message */}
        <div className="flex items-start justify-end gap-2.5">
          <div className="rounded-2xl rounded-tr-sm bg-gradient-to-r from-cyan-600 to-indigo-600 px-4 py-2 text-xs font-mono font-bold text-white shadow-md">
            {activePreset.command} {activePreset.subject}
          </div>
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800 text-cyan-300 border border-white/10 shrink-0">
            <User className="h-4 w-4" />
          </div>
        </div>

        {/* ChatGPT AI Output Message */}
        <div className="flex items-start gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white shadow-md shrink-0">
            <Bot className="h-4 w-4" />
          </div>

          <div className="flex-1 space-y-3 rounded-2xl rounded-tl-sm border border-white/10 bg-slate-950/80 p-4">
            {isGenerating ? (
              <div className="flex items-center gap-2 text-xs text-cyan-400 py-6">
                <RefreshCw className="h-4 w-4 animate-spin" />
                <span>Interpreting {activePreset.command} and generating technical visual breakdown...</span>
              </div>
            ) : (
              <>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {activePreset.responseDesc}
                </p>

                {/* Embedded Before/After Slider */}
                <div className="overflow-hidden rounded-xl border border-white/10 shadow-lg">
                  <BeforeAfterSlider
                    beforeImageUrl={activePreset.beforeUrl}
                    afterImageUrl={activePreset.afterUrl}
                    beforeLabel="Input Reference"
                    afterLabel={activePreset.command}
                  />
                </div>

                {/* Quick Copy Prompt Action */}
                <div className="flex items-center justify-between pt-1 border-t border-white/5">
                  <span className="text-[10px] text-slate-500 font-mono">
                    Mode: {activePreset.command}
                  </span>
                  <button
                    onClick={handleCopyPrompt}
                    className={`flex items-center gap-1 rounded-lg px-3 py-1 text-[11px] font-bold text-white transition-all ${
                      copied
                        ? "bg-emerald-600"
                        : "bg-slate-800 hover:bg-cyan-500 text-slate-200"
                    }`}
                  >
                    {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    <span>{copied ? "Copied" : "Copy Prompt"}</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Simulator Input Bar */}
      <form onSubmit={handleSend} className="relative">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type a slash command (e.g. /anatomy pizza, /microscopic coffee)..."
          className="w-full rounded-2xl border border-white/10 bg-slate-950/90 pl-4 pr-12 py-3 text-xs text-white font-mono placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white shadow-md hover:opacity-95"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}
