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
} from "lucide-react";

export function AdminSidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/admin", label: "Dashboard Overview", icon: LayoutDashboard, exact: true },
    { href: "/admin/commands", label: "Prompt Commands", icon: Terminal },
    { href: "/admin/commands/new", label: "Add New Command", icon: PlusCircle },
    { href: "/admin/submissions", label: "Submissions Queue", icon: Inbox },
    { href: "/admin/categories", label: "Categories Master", icon: Layers },
    { href: "/admin/tags", label: "Tags Master", icon: Tag },
    { href: "/admin/audit-logs", label: "Audit Trail Logs", icon: History },
  ];

  return (
    <aside className="w-64 border-r border-white/5 bg-[#090D16] flex flex-col justify-between shrink-0 min-h-screen">
      <div className="p-4 space-y-6">
        {/* Brand */}
        <Link href="/admin" className="flex items-center gap-2.5 px-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-cyan-500 to-indigo-600 shadow-md shadow-cyan-500/20">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-white flex items-center gap-1">
              gptcommand <span className="text-[10px] text-cyan-400 font-mono">CMS</span>
            </span>
            <span className="text-[10px] text-slate-500">Control Panel</span>
          </div>
        </Link>

        {/* Navigation Items */}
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
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shadow-sm"
                    : "text-slate-400 hover:bg-slate-900/80 hover:text-white"
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? "text-cyan-400" : "text-slate-400"}`} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Switch to Public */}
      <div className="p-4 border-t border-white/5 space-y-2">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between rounded-xl border border-white/5 bg-slate-900/60 p-3 text-xs text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="h-3.5 w-3.5 text-cyan-400" />
            <span>View Live Showcase</span>
          </span>
          <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-400">Live</span>
        </Link>
      </div>
    </aside>
  );
}
