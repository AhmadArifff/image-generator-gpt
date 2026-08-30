"use client";

import React, { useState } from "react";
import { Copy, Check, Sliders, Bookmark } from "lucide-react";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { TiltCard } from "./ui/TiltCard";
import { soundFX } from "@/lib/sound-fx";
import type { CommandDTO } from "@gptcommand/shared";
import confetti from "canvas-confetti";
import { toast } from "sonner";

interface CommandCardProps {
  command: CommandDTO;
  onCustomize: (command: CommandDTO) => void;
  isBookmarked?: boolean;
  onToggleBookmark?: (command: CommandDTO) => void;
}

export function CommandCard({
  command,
  onCustomize,
  isBookmarked = false,
  onToggleBookmark,
}: CommandCardProps) {
  const [copied, setCopied] = useState(false);

  // Ensure prompt starts with commandKey (e.g. /crosssection Architectural longitudinal...)
  const formattedPromptToCopy = React.useMemo(() => {
    const key = command.commandKey.startsWith("/") ? command.commandKey : `/${command.commandKey}`;
    if (command.promptTemplate.startsWith(key)) {
      return command.promptTemplate;
    }
    return `${key} ${command.promptTemplate}`;
  }, [command]);

  const handleQuickCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(formattedPromptToCopy);
      setCopied(true);
      soundFX.playCopySuccess();
      toast.success(`Copied ${command.commandKey} prompt!`);

      // Fire increment copy API asynchronously
      fetch(`/api/commands/${command.id}/copy`, { method: "POST" }).catch(() => {});

      confetti({
        particleCount: 40,
        spread: 45,
        origin: { y: 0.85 },
        colors: ["#06B6D4", "#6366F1"],
      });

      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Failed to copy prompt");
    }
  };

  const handleCustomizeClick = () => {
    soundFX.playOpenModal();
    onCustomize(command);
  };

  return (
    <TiltCard maxTilt={6}>
      <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-md hover:border-cyan-500/40 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300">
        {/* Top Slider Showcase */}
        <div className="p-2 pb-0">
          <BeforeAfterSlider
            beforeImageUrl={command.beforeImageUrl}
            afterImageUrl={command.afterImageUrl}
            beforeLabel="Original"
            afterLabel="ChatGPT AI"
          />
        </div>

        {/* Card Info Content */}
        <div className="flex flex-1 flex-col p-5 space-y-4">
          {/* Header Key & Category & Bookmark */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-cyan-500/10 px-2.5 py-1 text-xs font-mono font-bold text-cyan-400 border border-cyan-500/20">
                {command.commandKey}
              </span>
              <span className="text-[11px] font-medium text-slate-400">
                {command.category?.name || "General"}
              </span>
            </div>

            {onToggleBookmark && (
              <button
                onClick={() => {
                  soundFX.playClick();
                  onToggleBookmark(command);
                }}
                className={`p-1.5 rounded-lg border transition-colors ${
                  isBookmarked
                    ? "border-amber-500/30 bg-amber-500/15 text-amber-400"
                    : "border-white/5 bg-slate-850 text-slate-500 hover:text-slate-200"
                }`}
                title={isBookmarked ? "Remove Bookmark" : "Save Prompt Offline"}
              >
                <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? "fill-amber-400 text-amber-400" : ""}`} />
              </button>
            )}
          </div>

          {/* Title & Description */}
          <div className="space-y-1.5 flex-1">
            <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
              {command.title}
            </h3>
            <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
              {command.description}
            </p>
          </div>

          {/* Prompt Template Snippet with Slash Prefix */}
          <div className="rounded-xl border border-white/5 bg-slate-950/70 p-3 font-mono text-[11px] text-slate-300 line-clamp-2 leading-relaxed">
            <span className="text-cyan-400 font-bold mr-1.5">{command.commandKey}</span>
            {command.promptTemplate.replace(new RegExp(`^\\s*${command.commandKey}\\s*`), "")}
          </div>

          {/* Tags */}
          {command.tags && command.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {command.tags.slice(0, 3).map(({ tag }) => (
                <span
                  key={tag.id}
                  className="rounded-md bg-slate-800/80 px-2 py-0.5 text-[10px] text-slate-400 border border-white/5"
                >
                  #{tag.name}
                </span>
              ))}
            </div>
          )}

          {/* Bottom Actions */}
          <div className="flex items-center gap-2 pt-2 border-t border-white/5">
            <button
              onClick={handleCustomizeClick}
              className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-slate-800/80 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700 hover:text-white transition-colors"
            >
              <Sliders className="h-3.5 w-3.5 text-cyan-400" />
              <span>Customize</span>
            </button>

            <button
              onClick={handleQuickCopy}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white transition-all ${
                copied
                  ? "bg-emerald-600 shadow-md shadow-emerald-600/30"
                  : "bg-gradient-to-r from-cyan-500 to-indigo-600 hover:opacity-95 shadow-md shadow-cyan-500/20"
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
