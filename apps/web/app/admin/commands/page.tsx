"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { PlusCircle, Search, Edit, Trash2, ExternalLink, Terminal, Eye, Sliders } from "lucide-react";
import { toast } from "sonner";

export default function AdminCommandsPage() {
  const [commands, setCommands] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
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

  const handleArchive = async (id: string, commandKey: string) => {
    if (!confirm(`Are you sure you want to archive ${commandKey}?`)) return;

    try {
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
            <Terminal className="h-6 w-6 text-cyan-400" />
            <span>Prompt Commands Management</span>
          </h1>
          <p className="text-xs text-slate-400">
            Create, edit, and organize prompt commands and parameters.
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

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter commands..."
            className="w-full rounded-xl border border-white/10 bg-slate-900/80 pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          {["ALL", "PUBLISHED", "DRAFT", "ARCHIVED"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition-all ${
                statusFilter === status
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-300"
                  : "bg-slate-900/60 border-white/5 text-slate-400 hover:border-white/20"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Datatable */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="border-b border-white/10 bg-slate-950/60 font-semibold uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-6 py-4">Command Key</th>
                <th className="px-6 py-4">Title & Category</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Copies</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    Loading command catalog from Supabase...
                  </td>
                </tr>
              ) : filteredCommands.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    No commands matching the criteria.
                  </td>
                </tr>
              ) : (
                filteredCommands.map((cmd) => (
                  <tr key={cmd.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="px-6 py-4 font-mono font-bold text-cyan-400">
                      {cmd.commandKey}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-white">{cmd.title}</div>
                      <div className="text-[11px] text-slate-400">{cmd.category?.name}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                          cmd.status === "PUBLISHED"
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                            : cmd.status === "DRAFT"
                            ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                            : "bg-red-500/10 text-red-400 border border-red-500/20"
                        }`}
                      >
                        {cmd.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center font-mono font-medium">
                      {cmd.copyCount}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/commands/${cmd.id}/edit`}
                          className="rounded-lg border border-white/10 bg-slate-800 p-2 text-slate-300 hover:bg-slate-700 hover:text-white"
                          title="Edit Command"
                        >
                          <Edit className="h-3.5 w-3.5" />
                        </Link>
                        {cmd.status !== "ARCHIVED" && (
                          <button
                            onClick={() => handleArchive(cmd.id, cmd.commandKey)}
                            className="rounded-lg border border-red-500/20 bg-red-500/10 p-2 text-red-400 hover:bg-red-500/20"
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
