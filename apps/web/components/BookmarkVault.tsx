"use client";

import React from "react";
import { X, Bookmark, Copy, Sparkles, Trash2, ArrowRight } from "lucide-react";
import type { CommandDTO } from "@gptcommand/shared";
import { toast } from "sonner";

interface BookmarkVaultProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarkedCommands: CommandDTO[];
  onRemoveBookmark: (id: string) => void;
  onSelectCommand: (cmd: CommandDTO) => void;
}

export function BookmarkVault({
  isOpen,
  onClose,
  bookmarkedCommands,
  onRemoveBookmark,
  onSelectCommand,
}: BookmarkVaultProps) {
  if (!isOpen) return null;

  const handleCopy = async (prompt: string, key: string) => {
    try {
      await navigator.clipboard.writeText(prompt);
      toast.success(`Copied ${key} prompt!`);
    } catch {
      toast.error("Failed to copy prompt");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#0F172A] border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Bookmark className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Offline Prompt Vault</h2>
                <span className="text-[11px] text-slate-400">
                  {bookmarkedCommands.length} saved prompts
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* List of Saved Prompts */}
          <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
            {bookmarkedCommands.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-400 space-y-2">
                <Bookmark className="h-8 w-8 mx-auto text-slate-600" />
                <p className="font-semibold text-slate-300">No saved prompts yet</p>
                <p className="text-[11px] text-slate-500">
                  Click the bookmark icon on any prompt card in the catalog to save it for quick offline access.
                </p>
              </div>
            ) : (
              bookmarkedCommands.map((cmd) => (
                <div
                  key={cmd.id}
                  className="rounded-xl border border-white/10 bg-slate-900/80 p-3.5 space-y-2.5 hover:border-cyan-500/30 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-cyan-500/10 px-2 py-0.5 text-[11px] font-mono font-bold text-cyan-400 border border-cyan-500/20">
                        {cmd.commandKey}
                      </span>
                      <span className="text-xs font-bold text-white truncate max-w-[150px]">
                        {cmd.title}
                      </span>
                    </div>

                    <button
                      onClick={() => onRemoveBookmark(cmd.id)}
                      className="p-1 text-slate-400 hover:text-red-400 transition-colors"
                      title="Remove Bookmark"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <p className="font-mono text-[11px] text-slate-300 line-clamp-2 bg-slate-950/70 p-2 rounded-lg border border-white/5">
                    {cmd.promptTemplate}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      onClick={() => {
                        onSelectCommand(cmd);
                        onClose();
                      }}
                      className="text-[11px] font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                    >
                      <span>Customize</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>

                    <button
                      onClick={() => handleCopy(cmd.promptTemplate, cmd.commandKey)}
                      className="flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-1 text-[11px] font-semibold text-slate-200 hover:bg-cyan-500 hover:text-white transition-colors"
                    >
                      <Copy className="h-3 w-3" /> Copy
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer Info */}
        <div className="border-t border-white/10 pt-3 text-[11px] text-slate-500 text-center">
          Persisted locally in your browser (Offline Vault)
        </div>
      </div>
    </div>
  );
}
