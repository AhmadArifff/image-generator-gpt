"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Terminal,
  Layers,
  Tag,
  History,
  Sparkles,
  ExternalLink,
  PlusCircle,
  Inbox,
  Activity,
  ShieldCheck,
} from "lucide-react";
import { soundFX } from "@/lib/sound-fx";

export function AdminSidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/admin", label: "Studio Overview", icon: LayoutDashboard, exact: true },
    { href: "/admin/commands", label: "Prompt Commands", icon: Terminal },
    { href: "/admin/commands/new", label: "Create Command", icon: PlusCircle },
    { href: "/admin/submissions", label: "Submissions Queue", icon: Inbox, badge: "Pending" },
    { href: "/admin/categories", label: "Categories Master", icon: Layers },
    { href: "/admin/tags", label: "Tags Taxonomy", icon: Tag },
    { href: "/admin/audit-logs", label: "Security & Audit", icon: History },
  ];

  return (
    <aside className="w-64 border-r border-white/10 bg-[#090D16]/90 backdrop-blur-2xl flex flex-col justify-between shrink-0 min-h-screen z-30">
      <div className="p-4 space-y-6">
        {/* Brand Header */}
        <Link
          href="/admin"
          onClick={() => soundFX.playClick()}
          className="flex items-center gap-3 px-2 py-1.5 rounded-2xl group transition-all"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 shadow-lg shadow-cyan-500/25 group-hover:scale-105 transition-transform">
            <Sparkles className="h-5 w-5 text-white" />
            <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-tr from-cyan-400 to-indigo-500 opacity-0 group-hover:opacity-50 blur transition-opacity" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-extrabold tracking-tight text-white flex items-center gap-1.5">
              gptcommand
              <span className="rounded-md bg-cyan-500/20 px-1.5 py-0.2 text-[9px] font-mono text-cyan-300 font-bold border border-cyan-500/30">
                CORE
              </span>
            </span>
            <span className="text-[10px] text-slate-400 font-medium">AI Studio Command Center</span>
          </div>
        </Link>

        {/* Live Engine Status Pill */}
        <div className="mx-2 flex items-center justify-between rounded-xl border border-white/5 bg-slate-950/70 px-3 py-2 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-slate-300 font-medium font-mono text-[10px]">AI Engine v2.4</span>
          </div>
          <span className="text-[10px] text-emerald-400 font-mono font-bold">ONLINE</span>
        </div>

        {/* Navigation Items */}
        <div className="space-y-1.5">
          <span className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono">
            Navigation Menu
          </span>
          <nav className="space-y-1">
            {links.map((link) => {
              const isActive = link.exact
                ? pathname === link.href
                : pathname.startsWith(link.href) && link.href !== "/admin";
              const Icon = link.icon;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => soundFX.playClick()}
                  className={`group relative flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all duration-150 ${
                    isActive
                      ? "bg-gradient-to-r from-cyan-500/20 to-indigo-500/10 text-cyan-300 border border-cyan-500/40 shadow-md shadow-cyan-500/10"
                      : "text-slate-400 hover:bg-slate-900/80 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`h-4 w-4 transition-colors ${
                        isActive ? "text-cyan-400" : "text-slate-400 group-hover:text-cyan-300"
                      }`}
                    />
                    <span>{link.label}</span>
                  </div>

                  {link.badge && (
                    <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 text-[9px] font-bold text-indigo-300 border border-indigo-500/30">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Bottom Switch to Public */}
      <div className="p-4 border-t border-white/5 space-y-3 bg-slate-950/40">
        <div className="flex items-center justify-between px-2 text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            <span>Encrypted Session</span>
          </span>
          <span className="text-[10px] text-slate-500 font-mono">256-bit</span>
        </div>

        <Link
          href="/"
          target="_blank"
          onClick={() => soundFX.playClick()}
          className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/80 p-3 text-xs font-bold text-slate-300 hover:bg-cyan-500/10 hover:border-cyan-500/30 hover:text-cyan-300 transition-all shadow-inner"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="h-3.5 w-3.5 text-cyan-400" />
            <span>View Public Studio</span>
          </span>
          <span className="text-[10px] bg-cyan-500/20 border border-cyan-500/30 px-1.5 py-0.5 rounded text-cyan-300 font-mono">
            LIVE ↗
          </span>
        </Link>
      </div>
    </aside>
  );
}
