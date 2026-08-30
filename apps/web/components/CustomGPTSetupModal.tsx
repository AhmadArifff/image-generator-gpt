"use client";

import React, { useState } from "react";
import { X, Sparkles, Copy, Check, Terminal, ExternalLink, Zap } from "lucide-react";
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

1. /cutaway [Subject]
Prompt: "Photorealistic 3D technical cutaway section diagram of [Subject], top-left bold brand logo and title header '[Subject] CUTAWAY', half solid exterior body shell and half precisely cut open exposing engine, powertrain, suspension, transmission, chassis structure and interior seating, surrounded by fine white callout pointer lines and technical specification labels in clean modern typography, dark neutral studio gradient background, high-end commercial automotive technical illustration, 8k octane render."

2. /anatomy [Subject]
Prompt: "Technical scientific exploded anatomy breakdown diagram of [Subject], top-left bold title '[Subject] ANATOMY', separated levitating layers floating sequentially in zero gravity, connected with neat fine-line callout pointer labels specifying ingredients, materials, and internal layers, clean neutral studio background, isometric perspective, hyper-detailed 8k commercial render."

3. /microscopic [MaterialOrOrganism]
Prompt: "Colorized scanning electron microscope (SEM) photo of [MaterialOrOrganism], top-left title '[MaterialOrOrganism] NANOSCALE 50,000x', extreme 50,000x magnification showing atomic crystalline surface textures, high depth of field, false-color electron luminescence, labeled scientific scale bar (10 µm), scientifically accurate nanostructure."

4. /explodedview [Object]
Prompt: "Ultra-precise mechanical CAD exploded view diagram of [Object], top-left title '[Object] ASSEMBLY EXPLODED VIEW', all interior gears, screws, bearings, and casing levitating in disassembled alignment along dashed axial guide lines, labeled component callout numbers, dark blueprint gradient background, isometric technical render."

5. /blueprint [Subject]
Prompt: "Vintage architectural cyanotype blueprint schematic of [Subject], top-left title '[Subject] TECHNICAL SCHEMATIC', white architectural drafting grid lines on deep Prussian blue paper, technical measurement annotations, orthogonal multi-angle orthographic views (Front, Side, Top, Cross-Section)."

6. /xray [Subject]
Prompt: "High-voltage medical radiographic X-ray scan of [Subject], top-left diagnostic header '[Subject] X-RAY DENSITY SCAN', transparent fluoroscopy view, dense inner circuitry, metallic screws, and bone structures visible in luminous cyan on pitch black background, photorealistic radiological scan."

7. /ingredientexplosion [FoodOrItem]
Prompt: "High-speed commercial advertising photograph of [FoodOrItem] with all fresh raw ingredients exploding radially outward mid-air, dynamic liquid splashes, water droplets, and seasoning spices suspended in zero gravity, dramatic commercial studio lighting, 8k food photography."

8. /footweartechpack [ShoeType]
Prompt: "Industrial footwear design specification tech pack sheet for [ShoeType], top-left title '[ShoeType] DESIGN TECH PACK', exploded sole cushioning layers (outsole, EVA midsole, zoom air unit, insole), labeled material callouts, colorway pantone swatches, orthographic front, side, and bottom outsole tread views, clean white drafting backdrop."

9. /layers [Object]
Prompt: "Step-by-step separated layer stack diagram of [Object], top-left title '[Object] LAYER DECONSTRUCTION', horizontal floating translucent glass planes showing sequential composition from foundation to top finish, fine pointer labels explaining each layer, clean modern technical backdrop."

10. /360view [Subject]
Prompt: "Simultaneous 4-panel multi-angle studio turnaround showcase of [Subject], top-left title '[Subject] 360° TURNAROUND', 4 aligned views (Front Elevation, 3/4 Dynamic Perspective, Side Profile, Rear View) on a clean minimal pedestal, neutral studio lighting, 8k render."

11. /handwritten [Subject]
Prompt: "Vintage Renaissance Da Vinci sketchbook codex journal page of [Subject], top-left title '[Subject] CODEX MANUSCRIPT', sepia ink cross-hatching, weathered aged parchment paper, handwritten cursive mirror-script annotations, mechanical gear diagrams and anatomical studies, museum archival quality."

12. /labeledingredientbreakdown [DishOrProduct]
Prompt: "Top-down flat lay knolling arrangement breakdown of all raw ingredients that compose [DishOrProduct], top-left title '[DishOrProduct] INGREDIENT BREAKDOWN', perfectly spaced on a dark slate stone surface, clean white minimalist label text pointing to each item, commercial culinary photography."

13. /factoryline [Product]
Prompt: "High-tech automated smart factory assembly conveyor line manufacturing [Product], top-left title '[Product] AUTOMATED ASSEMBLY LINE', multi-axis robotic welding arms, precision laser calibration beams, sparkling sparks, cool industrial cleanroom lighting, depth of field."

14. /shotsetup [Scene]
Prompt: "Behind-the-scenes cinematic Hollywood film production set schematic diagram for [Scene], top-left title '[Scene] LIGHTING & CAMERA SETUP', showing cinema camera crane positions, key light softbox angles, c-stands, boom mics, and actor blocking marks, top-down isometric blueprint render."

15. /visuallearningwhiteboard [Concept]
Prompt: "Interactive educational classroom whiteboard explanation diagram of [Concept], top-left bold title '[Concept] EXPLAINED', colorful dry-erase marker doodles, step-by-step flowchart arrows, callout sticky notes, easy-to-understand visual hierarchy."

16. /fulllabeledcrosssection [MachineOrOrgan]
Prompt: "Full-bleed technical color cross-section rendering of [MachineOrOrgan], top-left header '[MachineOrOrgan] CROSS-SECTION', cut precisely down the center axis, exposing intricate inner chambers, fluid valves, and components, with fine white pointer lines connected to a numbered technical legend."

17. /timelineboard [HistoricalEventOrTech]
Prompt: "Horizontal chronological evolution timeline infographic board of [HistoricalEventOrTech], top-left title '[HistoricalEventOrTech] EVOLUTION TIMELINE', sequential milestone illustrations from vintage origins through modern iterations to futuristic concept designs, labeled dates and milestone badges."

18. /crosssection [ArchitectureOrObject]
Prompt: "Architectural longitudinal sectional perspective rendering of [ArchitectureOrObject], top-left title '[ArchitectureOrObject] ARCHITECTURAL SECTION', reinforced concrete foundation details, multi-level interior room elevations, steel rebar beams, ambient natural window lighting, 8k render."

19. /schematic [CircuitOrSystem]
Prompt: "High-density electronic engineering circuit schematic diagram of [CircuitOrSystem], top-left header '[CircuitOrSystem] PCB SCHEMATIC', gold and copper PCB trace bus lines, microchip pinout callouts, labeled capacitors, resistors, and test points, clean vector engineering layout on matte dark background."

20. /layerbylayer [Object]
Prompt: "3D additive manufacturing layer-by-layer build visualization of [Object], top-left title '[Object] 3D PRINT DEPOSITION', progressive build plate showing half-sintered glowing laser deposition lines, micro-layer stratification textures, stereolithography showcase lighting."

21. /piecebypiece [Object]
Prompt: "Ultra-clean knolling assembly puzzle flat-lay layout of [Object] disassembled down into every single individual component, bolt, screw, and fastener, top-left title '[Object] PIECE BY PIECE BREAKDOWN', arranged in orderly geometric rows on a matte studio surface with numerical part tags."

When the user gives any slash command (such as '/cutaway BMW', '/anatomy pizza', or '/microscopic coffee bean'), immediately interpret the command and subject, describe the technical breakdown with pointer callouts and title header, and generate the image accordingly!`;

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
              <p className="text-xs text-slate-400">Use short commands like <code className="text-cyan-400 font-mono">/cutaway BMW</code> or <code className="text-cyan-400 font-mono">/anatomy pizza</code> directly in ChatGPT.</p>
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
                Click the button below to copy the master instructions containing all 21 technical slash commands.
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
                Type <code className="text-cyan-300 font-mono">/cutaway BMW</code> or <code className="text-cyan-300 font-mono">/anatomy pizza</code>!
              </p>
            </div>
          </div>

          {/* Master Prompt Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                <span>Master System Prompt (21 Callout & Title Commands)</span>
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
