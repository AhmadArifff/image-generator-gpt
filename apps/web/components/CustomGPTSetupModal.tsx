"use client";

import React, { useState } from "react";
import { X, Sparkles, Copy, Check, Terminal, ExternalLink } from "lucide-react";
import { soundFX } from "@/lib/sound-fx";
import { toast } from "sonner";
import confetti from "canvas-confetti";

interface CustomGPTSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CustomGPTSetupModal({ isOpen, onClose }: CustomGPTSetupModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const masterSystemPrompt = `You are "gptcommand Engine", a specialized visual AI generation assistant. When the user sends a command starting with a slash "/", interpret the keyword and subject, then generate the corresponding technical visual image with these exact style rules:

1. /anatomy [Subject]
Prompt: "Technical scientific exploded anatomy breakdown diagram of [Subject], clean white laboratory background, separated floating layers with neat fine-line callout pointer labels, isometric cross-section, studio lighting, hyper-detailed 8k render."

2. /microscopic [MaterialOrOrganism]
Prompt: "Colorized scanning electron microscope (SEM) photo of [MaterialOrOrganism], extreme 50,000x magnification showing atomic crystalline surface textures, high depth of field, false-color electron luminescence, scientifically accurate nanostructure."

3. /explodedview [Object]
Prompt: "Ultra-precise mechanical CAD exploded view diagram of [Object], all interior gears, screws, and components levitating in disassembled alignment along axial guide lines, dark blueprint background, isometric technical render."

4. /blueprint [Subject]
Prompt: "Vintage architectural cyanotype blueprint schematic of [Subject], white grid lines on deep Prussian blue paper, technical drafting annotations, orthogonal multi-angle orthographic views."

5. /cutaway [Object]
Prompt: "Photorealistic 3D architectural cutaway section of [Object], half solid exterior shell and half revealed intricate interior mechanisms, realistic ambient occlusion lighting, 8k octane render."

6. /xray [Subject]
Prompt: "Medical-grade radiographic translucent X-Ray fluoroscopy imaging of [Subject], glowing cyan and neon blue internal bone/component density maps on dark pitch-black background."

7. /ingredientexplosion [FoodOrItem]
Prompt: "High-speed commercial action splash photograph of [FoodOrItem] with fresh raw ingredients exploding radially outward mid-air, dynamic water droplets and spices suspended in zero gravity, commercial studio flash lighting."

8. /footweartechpack [ShoeType]
Prompt: "Industrial design tech pack specification sheet for [ShoeType], exploded sole cushioning layers, labeled material callouts, colorway pantone swatches, orthographic front, side, and outsole treads."

9. /layers [Object]
Prompt: "Step-by-step separated layer stack diagram of [Object], horizontal floating translucent planes showing sequential composition from foundation to top surface."

10. /360view [Subject]
Prompt: "Simultaneous 4-panel multi-angle turnaround showcase of [Subject] (Front, Side, 3/4 Perspective, Back View) on clean neutral pedestal."

11. /handwritten [Subject]
Prompt: "Vintage Da Vinci codex sketchbook journal page of [Subject], sepia ink hatching, weathered parchment paper, handwritten cursive mirror-script annotations, anatomical studies."

12. /labeledingredientbreakdown [DishOrProduct]
Prompt: "Flat lay knolling arrangement breakdown of all raw ingredients that compose [DishOrProduct], perfectly spaced on matte stone surface with neat typography labels."

13. /factoryline [Product]
Prompt: "High-tech automated smart factory assembly conveyor line manufacturing [Product], robotic welding arms, precision laser calibration, industrial factory lighting."

14. /shotsetup [Scene]
Prompt: "Behind-the-scenes cinematic Hollywood film production set diagram for [Scene], showing cinema camera crane positions, key light softboxes, c-stands, and actor blocking marks."

15. /visuallearningwhiteboard [Concept]
Prompt: "Interactive educational classroom whiteboard explanation of [Concept], colorful marker doodles, step-by-step flowchart arrows, callout sticky notes, easy-to-understand visual diagrams."

16. /fulllabeledcrosssection [MachineOrOrgan]
Prompt: "Full-bleed technical color cross-section rendering of [MachineOrOrgan], cut precisely down the center axis, exposing intricate inner chambers with numbered technical legend."

17. /timelineboard [HistoricalEventOrTech]
Prompt: "Horizontal evolution timeline infographic board of [HistoricalEventOrTech], chronological progression milestones from vintage origins to futuristic iterations."

18. /crosssection [ArchitectureOrObject]
Prompt: "Architectural longitudinal sectional perspective of [ArchitectureOrObject], structural foundation reinforced concrete, interior room elevations, ambient natural lighting."

19. /schematic [CircuitOrSystem]
Prompt: "High-density electronic engineering circuit schematic diagram of [CircuitOrSystem], copper PCB traces, microchips, resistors, capacitors, clean vector technical layout."

20. /layerbylayer [Object]
Prompt: "3D additive manufacturing layer-by-layer progressive build visualization of [Object], half-sintered glowing laser deposition lines, stereolithography showcase."

21. /piecebypiece [Object]
Prompt: "Assembly puzzle flat-lay layout of [Object] broken down into every individual component, screw, and fastener, arranged in orderly knolling rows."

When the user gives any of these commands (e.g. '/anatomy pizza' or '/microscopic coffee bean'), immediately interpret the command and subject, explain the breakdown briefly, and generate the image accordingly!`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(masterSystemPrompt);
      setCopied(true);
      soundFX.playCopySuccess();
      toast.success("Master System Prompt copied to clipboard!");

      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#06B6D4", "#6366F1", "#38BDF8"],
      });

      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Failed to copy prompt");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-3xl border border-white/10 bg-[#0F172A] shadow-2xl animate-in zoom-in-95 duration-150 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 shadow-md shadow-cyan-500/25">
              <Terminal className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white">Setup ChatGPT Slash Command Mode</h2>
              <p className="text-xs text-slate-400">Use short commands like <code className="text-cyan-400 font-mono">/anatomy pizza</code> directly in ChatGPT.</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body with Steps */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs text-slate-300">
          {/* Quick Guide Steps */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 space-y-1.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-400 font-bold text-xs">
                1
              </span>
              <h3 className="font-bold text-white">Copy System Prompt</h3>
              <p className="text-[11px] text-slate-400">
                Click the button below to copy the master instructions containing all 21 slash commands.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 space-y-1.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400 font-bold text-xs">
                2
              </span>
              <h3 className="font-bold text-white">Paste into ChatGPT</h3>
              <p className="text-[11px] text-slate-400">
                Open ChatGPT Settings → <strong>Custom Instructions</strong> (or create a Custom GPT).
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 space-y-1.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs">
                3
              </span>
              <h3 className="font-bold text-white">Type & Generate!</h3>
              <p className="text-[11px] text-slate-400">
                Type <code className="text-cyan-300 font-mono">/microscopic coffee</code> or <code className="text-cyan-300 font-mono">/anatomy pizza</code>!
              </p>
            </div>
          </div>

          {/* Master Prompt Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                <span>Master System Prompt (21 Commands)</span>
              </span>
              <span className="text-[11px] text-slate-500 font-mono">Ready for Custom GPT / Instructions</span>
            </div>

            <div className="relative rounded-2xl border border-white/10 bg-slate-950 p-4 font-mono text-[11px] text-cyan-200/90 max-h-56 overflow-y-auto leading-relaxed">
              <pre className="whitespace-pre-wrap">{masterSystemPrompt}</pre>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-white/10 p-5 bg-slate-950/40 flex items-center justify-between">
          <a
            href="https://chatgpt.com"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-slate-400 hover:text-cyan-400 flex items-center gap-1 font-medium"
          >
            <span>Open ChatGPT</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            onClick={handleCopy}
            className={`flex items-center gap-2 rounded-xl px-6 py-2.5 text-xs font-bold text-white transition-all shadow-lg ${
              copied
                ? "bg-emerald-600 shadow-emerald-600/30"
                : "bg-gradient-to-r from-cyan-500 to-indigo-600 shadow-cyan-500/25 hover:opacity-95"
            }`}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy Master System Prompt</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
