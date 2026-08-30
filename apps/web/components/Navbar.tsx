"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Command, Bookmark, PlusCircle, Shield, Terminal } from "lucide-react";
import { soundFX } from "@/lib/sound-fx";

interface NavbarProps {
  onOpenPalette: () => void;
  onOpenSubmitModal?: () => void;
  onOpenBookmarkVault?: () => void;
  onOpenCustomGPTSetup?: () => void;
  bookmarkCount?: number;
}

export function Navbar({
  onOpenPalette,
  onOpenSubmitModal,
  onOpenBookmarkVault,
  onOpenCustomGPTSetup,
  bookmarkCount = 0,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#090D16]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 shadow-md shadow-cyan-500/25 group-hover:scale-105 transition-transform">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-extrabold tracking-tight text-white group-hover:text-cyan-400 transition-colors">
              gptcommand
            </span>
            <span className="text-[10px] font-mono text-cyan-400 font-medium -mt-1">
              AI Prompt Studio
            </span>
          </div>
        </Link>

        {/* Action Group */}
        <div className="flex items-center gap-2.5">
          {/* Quick Search Shortcut Bar */}
          <button
            onClick={() => {
              soundFX.playOpenModal();
              onOpenPalette();
            }}
            className="hidden sm:flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-3.5 py-1.5 text-xs text-slate-400 hover:border-cyan-500/40 hover:text-slate-200 transition-all shadow-inner"
          >
            <Command className="h-3.5 w-3.5 text-cyan-400" />
            <span>Search prompt...</span>
            <kbd className="ml-2 rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-mono text-slate-300 border border-slate-700">
              Cmd K
            </kbd>
          </button>

          {/* Setup ChatGPT Slash Mode Button */}
          {onOpenCustomGPTSetup && (
            <button
              onClick={() => {
                soundFX.playOpenModal();
                onOpenCustomGPTSetup();
              }}
              className="flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold text-cyan-300 hover:bg-cyan-500/20 transition-colors"
              title="Setup Custom Instructions / GPT"
            >
              <Terminal className="h-3.5 w-3.5 text-cyan-400" />
              <span className="hidden lg:inline">ChatGPT Slash Mode</span>
            </button>
          )}

          {/* Bookmark Vault Button */}
          {onOpenBookmarkVault && (
            <button
              onClick={() => {
                soundFX.playOpenModal();
                onOpenBookmarkVault();
              }}
              className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/60 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
              title="Offline Saved Prompts"
            >
              <Bookmark className="h-3.5 w-3.5 text-amber-400" />
              <span className="hidden md:inline">Saved</span>
              {bookmarkCount > 0 && (
                <span className="rounded-full bg-amber-500/20 px-1.5 py-0.2 text-[10px] font-bold text-amber-300 font-mono">
                  {bookmarkCount}
                </span>
              )}
            </button>
          )}

          {/* Submit Prompt Button */}
          {onOpenSubmitModal && (
            <button
              onClick={() => {
                soundFX.playOpenModal();
                onOpenSubmitModal();
              }}
              className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/80 px-3.5 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <PlusCircle className="h-3.5 w-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Submit Prompt</span>
            </button>
          )}

          {/* Admin CMS Direct Link */}
          <Link
            href="/admin"
            className="flex items-center gap-1 rounded-xl border border-white/10 bg-slate-900/80 p-2 text-slate-400 hover:text-white hover:border-white/20 transition-colors"
            title="Admin CMS Portal"
          >
            <Shield className="h-4 w-4 text-slate-400" />
          </Link>
        </div>
      </div>
    </header>
  );
}
