"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { PlusCircle, Search, Edit, Trash2, Terminal, Copy, Check, Eye } from "lucide-react";
import { soundFX } from "@/lib/sound-fx";
import { toast } from "sonner";

export default function AdminCommandsPage() {
  const [commands, setCommands] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCommands = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/admin/commands");
      const data = await res.json();
      if (res.ok && data.commands) {
        setCommands(data.commands);
      }
    } catch (err) {
      toast.error("Failed to load commands");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCommands();
  }, []);

  const handleCopy = async (cmd: any) => {
    try {
      const key = cmd.commandKey.startsWith("/") ? cmd.commandKey : `/${cmd.commandKey}`;
      const textToCopy = cmd.promptTemplate.startsWith(key)
        ? cmd.promptTemplate
        : `${key} ${cmd.promptTemplate}`;

      await navigator.clipboard.writeText(textToCopy);
      setCopiedId(cmd.id);
      soundFX.playCopySuccess();
      toast.success(`Copied prompt for ${cmd.commandKey}`);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      toast.error("Failed to copy prompt");
    }
  };

  const handleArchive = async (id: string, commandKey: string) => {
    if (!confirm(`Are you sure you want to archive ${commandKey}?`)) return;

    try {
      soundFX.playClick();
      const res = await fetch(`/api/admin/commands/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success(`Archived ${commandKey}`);
        fetchCommands();
      } else {
        toast.error("Failed to archive command");
      }
    } catch (err) {
      toast.error("Error archiving command");
    }
  };

  const filteredCommands = commands.filter((cmd) => {
    if (statusFilter !== "ALL" && cmd.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        cmd.commandKey.toLowerCase().includes(q) ||
        cmd.title.toLowerCase().includes(q) ||
        cmd.category?.name.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-0.5 text-xs font-mono font-bold text-cyan-300 mb-2">
            <span>DATABASE MANAGEMENT</span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
            <Terminal className="h-6 w-6 text-cyan-400" />
            <span>Prompt Commands Catalog</span>
          </h1>
          <p className="text-xs text-slate-400">
            Kelola seluruh {commands.length} prompt commands visual AI, parameter variabel, dan asset preview.
          </p>
        </div>

        <Link
          href="/admin/commands/new"
          onClick={() => soundFX.playClick()}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-3 text-xs font-bold text-white shadow-xl shadow-cyan-500/25 hover:opacity-95 transition-all"
        >
          <PlusCircle className="h-4 w-4" />
          <span>Add New Command</span>
        </Link>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-cyan-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search command key, title, or category..."
            className="w-full rounded-2xl border border-white/10 bg-slate-900/80 pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {["ALL", "PUBLISHED", "DRAFT", "ARCHIVED"].map((status) => (
            <button
              key={status}
              onClick={() => {
                soundFX.playClick();
                setStatusFilter(status);
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold border transition-all ${
                statusFilter === status
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-md shadow-cyan-500/10"
                  : "bg-slate-900/60 border-white/5 text-slate-400 hover:border-white/20"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Datatable Card */}
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-xl shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="border-b border-white/10 bg-slate-950/80 font-semibold uppercase tracking-wider text-slate-400 text-[11px]">
              <tr>
                <th className="px-6 py-4">Command Key</th>
                <th className="px-6 py-4">Title & Details</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Copies</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <div className="h-6 w-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                      <span>Loading prompt catalog from Supabase PostgreSQL...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredCommands.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-slate-400">
                    No prompt commands found matching criteria.
                  </td>
                </tr>
              ) : (
                filteredCommands.map((cmd) => (
                  <tr key={cmd.id} className="hover:bg-slate-800/40 transition-colors group">
                    <td className="px-6 py-4">
                      <span className="rounded-lg bg-cyan-500/15 px-2.5 py-1 text-xs font-mono font-bold text-cyan-300 border border-cyan-500/30">
                        {cmd.commandKey}
                      </span>
                    </td>
                    <td className="px-6 py-4 max-w-sm">
                      <div className="font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {cmd.title}
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono line-clamp-1 mt-0.5">
                        {cmd.promptTemplate}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-300 font-medium">
                      {cmd.category?.name || "General"}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          cmd.status === "PUBLISHED"
                            ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                            : cmd.status === "DRAFT"
                            ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                            : "bg-red-500/15 text-red-400 border border-red-500/30"
                        }`}
                      >
                        {cmd.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center font-mono font-bold text-slate-300">
                      {cmd.copyCount}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* Quick Copy Prompt Button */}
                        <button
                          onClick={() => handleCopy(cmd)}
                          className="rounded-xl border border-white/10 bg-slate-800/80 p-2 text-slate-300 hover:bg-cyan-500 hover:text-white transition-colors"
                          title="Copy Full Prompt with Slash Prefix"
                        >
                          {copiedId === cmd.id ? (
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>

                        {/* Edit Button */}
                        <Link
                          href={`/admin/commands/${cmd.id}/edit`}
                          onClick={() => soundFX.playClick()}
                          className="rounded-xl border border-white/10 bg-slate-800/80 p-2 text-slate-300 hover:bg-indigo-600 hover:text-white transition-colors"
                          title="Edit Command"
                        >
                          <Edit className="h-3.5 w-3.5" />
                        </Link>

                        {/* Archive Button */}
                        {cmd.status !== "ARCHIVED" && (
                          <button
                            onClick={() => handleArchive(cmd.id, cmd.commandKey)}
                            className="rounded-xl border border-red-500/20 bg-red-500/10 p-2 text-red-400 hover:bg-red-500 hover:text-white transition-colors"
                            title="Archive"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
