"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Command, Search, Github, Shield } from "lucide-react";

interface NavbarProps {
  onOpenPalette: () => void;
}

export function Navbar({ onOpenPalette }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#090D16]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-200">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
              gptcommand
              <span className="rounded-md bg-cyan-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-400 border border-cyan-500/20">
                v1.2
              </span>
            </span>
            <span className="text-[11px] text-slate-400 -mt-1">AI Prompt Studio & Showcase</span>
          </div>
        </Link>

        {/* Global Search Trigger (Cmd+K) */}
        <button
          onClick={onOpenPalette}
          className="hidden sm:flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900/60 px-4 py-2 text-sm text-slate-400 hover:border-cyan-500/40 hover:text-slate-200 transition-all shadow-inner"
        >
          <Search className="h-4 w-4 text-cyan-400" />
          <span>Search 21+ commands...</span>
          <kbd className="flex items-center gap-0.5 rounded bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-400 border border-slate-700">
            <Command className="h-3 w-3" /> K
          </kbd>
        </button>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenPalette}
            className="flex sm:hidden h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-slate-900/60 text-slate-300"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </button>

          <a
            href="https://github.com/AhmadArifff/image-generator-gpt"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-900/50 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <Github className="h-4 w-4" />
            <span className="hidden md:inline">GitHub</span>
          </a>

          <Link
            href="/admin"
            className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md shadow-cyan-500/20 hover:opacity-95 transition-opacity"
          >
            <Shield className="h-3.5 w-3.5" />
            <span>Admin CMS</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
