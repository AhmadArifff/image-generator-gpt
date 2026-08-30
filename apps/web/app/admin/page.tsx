import React from "react";
import Link from "next/link";
import { prisma } from "@gptcommand/database";
import {
  Terminal,
  Layers,
  Copy,
  PlusCircle,
  TrendingUp,
  History,
  ArrowUpRight,
  Inbox,
  Sparkles,
  Zap,
  Activity,
  CheckCircle2,
} from "lucide-react";

export const revalidate = 0; // Dynamic server component

export default async function AdminDashboardPage() {
  const [
    totalCommands,
    totalCategories,
    totalTags,
    totalCopies,
    pendingSubmissions,
    recentCommands,
    recentAuditLogs,
  ] = await Promise.all([
    prisma.command.count({ where: { status: { not: "ARCHIVED" } } }),
    prisma.category.count(),
    prisma.tag.count(),
    prisma.command.aggregate({ _sum: { copyCount: true } }),
    prisma.communitySubmission.count({ where: { status: "PENDING" } }),
    prisma.command.findMany({
      take: 6,
      orderBy: { createdAt: "desc" },
      include: { category: true },
    }),
    prisma.auditLog.findMany({
      take: 6,
      orderBy: { createdAt: "desc" },
      include: { user: { select: { name: true, email: true } } },
    }),
  ]);

  const stats = [
    {
      label: "Active Prompt Commands",
      value: totalCommands,
      icon: Terminal,
      color: "from-cyan-500 to-blue-600",
      glowColor: "shadow-cyan-500/20",
      change: "21 Technical Presets",
    },
    {
      label: "Pending Submissions",
      value: pendingSubmissions,
      icon: Inbox,
      color: "from-amber-500 to-orange-600",
      glowColor: "shadow-amber-500/20",
      change: pendingSubmissions > 0 ? "Requires Moderation" : "All Reviewed",
      alert: pendingSubmissions > 0,
    },
    {
      label: "Total Prompt Copies",
      value: totalCopies._sum.copyCount || 0,
      icon: Copy,
      color: "from-emerald-500 to-teal-600",
      glowColor: "shadow-emerald-500/20",
      change: "Real-time Interactions",
    },
    {
      label: "Master Taxonomies",
      value: `${totalCategories} Cat / ${totalTags} Tags`,
      icon: Layers,
      color: "from-indigo-500 to-purple-600",
      glowColor: "shadow-indigo-500/20",
      change: "Zero Hardcoded Tables",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Banner & Header */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-indigo-950/40 p-6 md:p-8 backdrop-blur-xl shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-0.5 text-xs font-mono font-bold text-cyan-300">
              <Sparkles className="h-3 w-3 text-cyan-400" />
              <span>SUPERADMIN STUDIO</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
              Studio Command Center
            </h1>
            <p className="text-xs md:text-sm text-slate-400 max-w-xl">
              Kelola prompt command visual AI, moderasi submission komunitas, dan pantau metrik real-time Supabase PostgreSQL.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/admin/submissions"
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-xs font-bold text-slate-200 hover:bg-slate-800 hover:text-white transition-all shadow-md"
            >
              <Inbox className="h-4 w-4 text-amber-400" />
              <span>Review Submissions ({pendingSubmissions})</span>
            </Link>

            <Link
              href="/admin/commands/new"
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-3 text-xs font-bold text-white shadow-xl shadow-cyan-500/25 hover:opacity-95 transition-all"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Create New Command</span>
            </Link>
          </div>
        </div>

        {/* Ambient Corner Glow */}
        <div className="pointer-events-none absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className={`relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 p-5 backdrop-blur-md space-y-3 hover:border-cyan-500/40 hover:shadow-xl ${stat.glowColor} transition-all duration-200`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">{stat.label}</span>
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr ${stat.color} text-white shadow-lg`}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div>
                <span className="text-3xl font-black tracking-tight text-white">{stat.value}</span>
                <div className="flex items-center gap-1.5 mt-1.5">
                  {stat.alert && <span className="h-2 w-2 rounded-full bg-amber-400 animate-ping" />}
                  <p className="text-[11px] text-slate-400 font-medium">{stat.change}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Recent Commands */}
        <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-slate-900/60 p-6 space-y-5 backdrop-blur-md shadow-xl">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Terminal className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-white">Recently Synced Commands</h2>
                <p className="text-[11px] text-slate-400">Live prompt templates with slash prefix execution</p>
              </div>
            </div>

            <Link
              href="/admin/commands"
              className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-bold"
            >
              <span>Manage All</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-white/5">
            {recentCommands.map((cmd) => (
              <div
                key={cmd.id}
                className="py-3.5 flex items-center justify-between gap-4 group hover:bg-white/[0.02] px-2 rounded-xl transition-colors"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-cyan-500/15 px-2.5 py-0.5 text-xs font-mono font-bold text-cyan-300 border border-cyan-500/30">
                      {cmd.commandKey}
                    </span>
                    <span className="text-xs font-bold text-white truncate group-hover:text-cyan-300 transition-colors">
                      {cmd.title}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 truncate font-mono">
                    {cmd.promptTemplate}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="hidden sm:inline-block rounded-md bg-slate-800/80 px-2 py-1 text-[10px] font-mono text-slate-400">
                    {cmd.copyCount} copies
                  </span>
                  <Link
                    href={`/admin/commands/${cmd.id}/edit`}
                    className="rounded-xl border border-white/10 bg-slate-800/80 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-cyan-500 hover:text-white transition-colors"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Audit Trail Activity */}
        <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-slate-900/60 p-6 space-y-5 backdrop-blur-md shadow-xl">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <History className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-white">Security & Audit Trail</h2>
                <p className="text-[11px] text-slate-400">Database revision change logging</p>
              </div>
            </div>

            <Link
              href="/admin/audit-logs"
              className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-bold"
            >
              <span>View Logs</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {recentAuditLogs.map((log) => (
              <div
                key={log.id}
                className="rounded-2xl border border-white/5 bg-slate-950/70 p-3.5 text-xs space-y-1.5 hover:border-white/10 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-mono font-bold ${
                      log.action === "CREATE"
                        ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                        : log.action === "UPDATE"
                        ? "bg-amber-500/15 text-amber-400 border border-amber-500/20"
                        : "bg-cyan-500/15 text-cyan-400 border border-cyan-500/20"
                    }`}
                  >
                    {log.action} {log.entity}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {new Date(log.createdAt).toLocaleTimeString()}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300">
                  {log.action} on {log.entity} (#{log.entityId.slice(0, 8)})
                </p>
                <p className="text-[10px] text-slate-500">
                  Actor: <span className="text-slate-400">{log.user?.name || "System Admin"}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
