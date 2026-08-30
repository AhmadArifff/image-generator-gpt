"use client";

import React, { useState, useMemo } from "react";
import { Copy, Check, Sparkles, X, Sliders, ExternalLink, Terminal, Zap } from "lucide-react";
import { compilePrompt, type CommandDTO } from "@gptcommand/shared";
import { soundFX } from "@/lib/sound-fx";
import confetti from "canvas-confetti";
import { toast } from "sonner";

interface VariableModalProps {
  command: CommandDTO | null;
  isOpen: boolean;
  onClose: () => void;
}

export function VariableModal({ command, isOpen, onClose }: VariableModalProps) {
  const [selectedModel, setSelectedModel] = useState<"ChatGPT" | "Midjourney" | "Flux">("ChatGPT");
  const [selectedAspectRatio, setSelectedAspectRatio] = useState<"1:1" | "16:9" | "9:16" | "4:5">("1:1");
  const [variables, setVariables] = useState<Record<string, string>>({});
  const [copiedFull, setCopiedFull] = useState(false);
  const [copiedSlash, setCopiedSlash] = useState(false);

  // Initialize variables from command parameters
  React.useEffect(() => {
    if (command && command.defaultParams) {
      const initialVars: Record<string, string> = {};
      command.defaultParams.forEach((param) => {
        initialVars[param.key] = param.default || "";
      });
      setVariables(initialVars);
    }
  }, [command]);

  // Compute slash command string (e.g. `/crosssection Modern Villa` or `/cutaway BMW`)
  const slashCommandString = useMemo(() => {
    if (!command) return "";
    const firstVarKey = command.defaultParams?.[0]?.key;
    const subjectValue =
      firstVarKey && variables[firstVarKey]
        ? variables[firstVarKey]
        : command.defaultParams?.[0]?.default || "Subject";
    const key = command.commandKey.startsWith("/") ? command.commandKey : `/${command.commandKey}`;
    return `${key} ${subjectValue}`;
  }, [command, variables]);

  // Compute final compiled prompt with slash command prefix guaranteed
  const compiledPrompt = useMemo(() => {
    if (!command) return "";
    const result = compilePrompt(command.promptTemplate, {
      model: selectedModel,
      aspectRatio: selectedAspectRatio,
      variables,
      commandKey: command.commandKey,
      includeCommandPrefix: true,
      modelTemplates: (command.modelTemplates as Record<string, string>) || undefined,
    });
    if (result.isSuccess) {
      return result.data;
    }
    const key = command.commandKey.startsWith("/") ? command.commandKey : `/${command.commandKey}`;
    return `${key} ${command.promptTemplate}`;
  }, [command, selectedModel, selectedAspectRatio, variables]);

  if (!isOpen || !command) return null;

  const handleCopySlash = async () => {
    try {
      await navigator.clipboard.writeText(slashCommandString);
      setCopiedSlash(true);
      soundFX.playCopySuccess();
      toast.success(`Copied slash command: ${slashCommandString}`);
      setTimeout(() => setCopiedSlash(false), 2000);
    } catch {
      toast.error("Failed to copy slash command");
    }
  };

  const handleCopyFull = async () => {
    try {
      await navigator.clipboard.writeText(compiledPrompt);
      setCopiedFull(true);
      soundFX.playCopySuccess();
      toast.success("Full technical prompt copied with slash command prefix!");

      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ["#06B6D4", "#6366F1", "#10B981"],
      });

      setTimeout(() => setCopiedFull(false), 2500);
    } catch (err) {
      toast.error("Failed to copy to clipboard");
    }
  };

  const handleOpenChatGPT = () => {
    const encoded = encodeURIComponent(compiledPrompt);
    window.open(`https://chatgpt.com/?q=${encoded}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#0F172A] shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <span className="rounded-lg bg-cyan-500/10 px-2.5 py-1 text-xs font-mono font-bold text-cyan-400 border border-cyan-500/20">
              {command.commandKey}
            </span>
            <h2 className="text-base font-bold text-white truncate max-w-sm">{command.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="max-h-[75vh] overflow-y-auto p-6 space-y-6">
          {/* Quick Slash Command Option (Like ChatGPT Screenshot) */}
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                <span>ChatGPT Slash Command Syntax</span>
              </span>
              <span className="text-[10px] text-cyan-400/80 font-mono">Custom GPT Mode</span>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-cyan-500/30 bg-slate-950 px-3.5 py-2.5">
              <code className="text-xs font-mono font-bold text-cyan-300">
                {slashCommandString}
              </code>

              <button
                onClick={handleCopySlash}
                className={`flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-bold transition-all ${
                  copiedSlash
                    ? "bg-emerald-600 text-white"
                    : "bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30"
                }`}
              >
                {copiedSlash ? <Check className="h-3.5 w-3.5" /> : <Zap className="h-3.5 w-3.5" />}
                <span>{copiedSlash ? "Copied" : "Copy Slash"}</span>
              </button>
            </div>
          </div>

          {/* Target Model Tabs */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Target AI Model
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["ChatGPT", "Midjourney", "Flux"] as const).map((model) => (
                <button
                  key={model}
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setSelectedModel(model);
                  }}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                    selectedModel === model
                      ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-md shadow-cyan-500/10"
                      : "bg-slate-900/60 border-white/5 text-slate-400 hover:border-white/20"
                  }`}
                >
                  {model === "ChatGPT" ? "ChatGPT DALL-E 3" : model}
                </button>
              ))}
            </div>
          </div>

          {/* Aspect Ratio Presets */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Aspect Ratio
            </label>
            <div className="flex flex-wrap gap-2">
              {(["1:1", "16:9", "9:16", "4:5"] as const).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setSelectedAspectRatio(ratio);
                  }}
                  className={`py-1.5 px-3 rounded-lg text-xs font-medium border transition-all ${
                    selectedAspectRatio === ratio
                      ? "bg-indigo-500/20 border-indigo-400 text-indigo-300"
                      : "bg-slate-900/60 border-white/5 text-slate-400 hover:border-white/20"
                  }`}
                >
                  {ratio} {ratio === "1:1" ? "(Square)" : ratio === "16:9" ? "(Landscape)" : ratio === "9:16" ? "(Story/Portrait)" : ""}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Parameters Input Form */}
          {command.defaultParams && command.defaultParams.length > 0 && (
            <div className="space-y-3">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sliders className="h-3.5 w-3.5 text-cyan-400" />
                <span>Customize Subject & Variables</span>
              </label>
              <div className="space-y-3">
                {command.defaultParams.map((param) => (
                  <div key={param.key} className="space-y-1">
                    <label className="text-xs text-slate-300 font-medium">
                      {param.label} <span className="text-cyan-400 font-mono">[{param.key}]</span>
                    </label>
                    <input
                      type="text"
                      value={variables[param.key] ?? param.default}
                      onChange={(e) =>
                        setVariables((prev) => ({ ...prev, [param.key]: e.target.value }))
                      }
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                      placeholder={`e.g. BMW M340i Sedan, Modern Villa, Pepperoni Pizza...`}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Compiled Full Prompt Preview Box with Slash Command Prefix */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                <span>Full Prompt with Slash Command Prefix</span>
              </label>
              <span className="text-[11px] text-slate-400 font-mono">{compiledPrompt.length} characters</span>
            </div>
            <div className="relative rounded-2xl border border-white/10 bg-slate-950 p-4 font-mono text-xs text-cyan-100/90 leading-relaxed shadow-inner">
              {compiledPrompt}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="flex items-center justify-between border-t border-white/10 px-6 py-4 bg-slate-900/80">
          <button
            onClick={handleOpenChatGPT}
            className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-800 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Open in ChatGPT</span>
          </button>

          <button
            onClick={handleCopyFull}
            className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white shadow-lg transition-all ${
              copiedFull
                ? "bg-emerald-600 shadow-emerald-600/30"
                : "bg-gradient-to-r from-cyan-500 to-indigo-600 shadow-cyan-500/20 hover:opacity-95 active:scale-95"
            }`}
          >
            {copiedFull ? (
              <>
                <Check className="h-4 w-4" />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy Full Prompt</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
