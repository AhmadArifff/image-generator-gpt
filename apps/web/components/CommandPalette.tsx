"use client";

import React, { useEffect } from "react";
import { Command } from "cmdk";
import { Search, Sparkles, Copy, Sliders, ArrowRight } from "lucide-react";
import type { CommandDTO } from "@gptcommand/shared";

interface CommandPaletteProps {
  commands: CommandDTO[];
  isOpen: boolean;
  onClose: () => void;
  onSelectCommand: (cmd: CommandDTO) => void;
}

export function CommandPalette({
  commands,
  isOpen,
  onClose,
  onSelectCommand
}: CommandPaletteProps) {
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // Handled by parent toggle
      }
      if (e.key === "/" && !["INPUT", "TEXTAREA"].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0F172A] shadow-2xl animate-in zoom-in-95 duration-150">
        <Command className="w-full bg-transparent" loop>
          <div className="flex items-center border-b border-white/10 px-4 py-3.5 gap-3">
            <Search className="h-4 w-4 text-cyan-400 shrink-0" />
            <Command.Input
              autoFocus
              placeholder="Type a command (e.g. /explodedview, /blueprint, anatomy)..."
              className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
            />
            <kbd className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-slate-400 border border-slate-700">
              ESC
            </kbd>
          </div>

          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-sm text-slate-400">
              No matching prompt commands found.
            </Command.Empty>

            <Command.Group heading="Prompt Commands" className="text-[11px] font-semibold text-slate-400 px-2 py-1.5 uppercase tracking-wider">
              {commands.map((cmd) => (
                <Command.Item
                  key={cmd.id}
                  value={`${cmd.commandKey} ${cmd.title} ${cmd.category.name}`}
                  onSelect={() => {
                    onSelectCommand(cmd);
                    onClose();
                  }}
                  className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-200 hover:bg-cyan-500/10 hover:text-white cursor-pointer transition-colors aria-selected:bg-cyan-500/20 aria-selected:text-cyan-300"
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-md bg-cyan-500/10 px-2 py-0.5 text-xs font-mono font-bold text-cyan-400 border border-cyan-500/20">
                      {cmd.commandKey}
                    </span>
                    <span className="font-medium text-xs sm:text-sm">{cmd.title}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="hidden sm:inline text-[11px]">{cmd.category.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>

          <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 bg-slate-900/60 text-[11px] text-slate-400">
            <span>Navigation: ↑ ↓ to navigate, Enter to select</span>
            <span>gptcommand Studio</span>
          </div>
        </Command>
      </div>
    </div>
  );
}
