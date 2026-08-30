import React from "react";
import Link from "next/link";
import { prisma } from "@gptcommand/database";
import {
  Terminal,
  Layers,
  Copy,
  PlusCircle,
  Eye,
  TrendingUp,
  History,
  ArrowUpRight,
} from "lucide-react";

export const revalidate = 0; // Dynamic server component

export default async function AdminDashboardPage() {
  const [totalCommands, totalCategories, totalTags, totalCopies, recentCommands, recentAuditLogs] =
    await Promise.all([
      prisma.command.count({ where: { status: { not: "ARCHIVED" } } }),
      prisma.category.count(),
      prisma.tag.count(),
      prisma.command.aggregate({ _sum: { copyCount: true } }),
      prisma.command.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { category: true },
      }),
      prisma.auditLog.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { user: { select: { name: true, email: true } } },
      }),
    ]);

  const stats = [
    {
      label: "Active Commands",
      value: totalCommands,
      icon: Terminal,
      color: "from-cyan-500 to-blue-600",
      change: "+21 Initial Seeds",
    },
    {
      label: "Master Categories",
      value: totalCategories,
      icon: Layers,
      color: "from-indigo-500 to-purple-600",
      change: "Dynamic Master Tables",
    },
    {
      label: "Total Prompt Copies",
      value: totalCopies._sum.copyCount || 0,
      icon: Copy,
      color: "from-emerald-500 to-teal-600",
      change: "Live User Interactions",
    },
    {
      label: "Master Tags",
      value: totalTags,
      icon: TrendingUp,
      color: "from-amber-500 to-orange-600",
      change: "Search Index Tags",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">Dashboard Overview</h1>
          <p className="text-xs text-slate-400">
            Real-time content management & prompt command catalog metrics.
          </p>
        </div>

        <Link
          href="/admin/commands/new"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-opacity"
        >
          <PlusCircle className="h-4 w-4" />
          <span>Add New Command</span>
        </Link>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-5 backdrop-blur-md space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">{stat.label}</span>
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr ${stat.color} text-white shadow-md`}
                >
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div>
                <span className="text-3xl font-black tracking-tight text-white">{stat.value}</span>
                <p className="text-[11px] text-slate-500 mt-1">{stat.change}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Two Columns: Recent Commands & Recent Audit Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Recent Commands */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-slate-900/60 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Terminal className="h-4 w-4 text-cyan-400" />
              <span>Recently Updated Commands</span>
            </h2>
            <Link
              href="/admin/commands"
              className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-semibold"
            >
              View All <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="divide-y divide-white/5">
            {recentCommands.map((cmd) => (
              <div key={cmd.id} className="py-3 flex items-center justify-between gap-4">
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-cyan-500/10 px-2 py-0.5 text-[11px] font-mono font-bold text-cyan-400 border border-cyan-500/20">
                      {cmd.commandKey}
                    </span>
                    <span className="text-xs font-bold text-white truncate">{cmd.title}</span>
                  </div>
                  <span className="text-[11px] text-slate-400 truncate block">
                    {cmd.category?.name} • Copies: {cmd.copyCount}
                  </span>
                </div>
                <Link
                  href={`/admin/commands/${cmd.id}/edit`}
                  className="rounded-lg border border-white/10 bg-slate-800 px-3 py-1 text-[11px] font-medium text-slate-200 hover:bg-slate-700 transition-colors"
                >
                  Edit
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Recent Audit Trail Logs */}
        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-slate-900/60 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <History className="h-4 w-4 text-indigo-400" />
              <span>Audit Trail Activity</span>
            </h2>
            <Link
              href="/admin/audit-logs"
              className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-semibold"
            >
              Logs <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="space-y-3">
            {recentAuditLogs.map((log) => (
              <div
                key={log.id}
                className="rounded-xl border border-white/5 bg-slate-950/60 p-3 text-xs space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-mono font-bold ${
                      log.action === "CREATE"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : log.action === "UPDATE"
                        ? "bg-amber-500/10 text-amber-400"
                        : "bg-cyan-500/10 text-cyan-400"
                    }`}
                  >
                    {log.action} {log.entity}
                  </span>
                  <span className="text-[10px] text-slate-500">
                    {new Date(log.createdAt).toLocaleTimeString()}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  By {log.user?.name || "System Admin"} ({log.ipAddress || "local"})
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
