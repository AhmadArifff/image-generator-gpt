"use client";

import React, { useState, useEffect } from "react";
import { History, Shield, User, Clock, Terminal } from "lucide-react";
import { toast } from "sonner";

export default function AdminAuditLogsPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/audit-logs")
      .then((r) => r.json())
      .then((data) => {
        if (data.auditLogs) setLogs(data.auditLogs);
        setIsLoading(false);
      })
      .catch(() => {
        toast.error("Failed to load audit logs");
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
          <History className="h-6 w-6 text-indigo-400" />
          <span>Audit Trail & Activity Logs</span>
        </h1>
        <p className="text-xs text-slate-400">
          Complete chronological record of all administrative changes and prompt modifications.
        </p>
      </div>

      {/* Log Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="border-b border-white/10 bg-slate-950/60 font-semibold uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-6 py-4">Action & Entity</th>
                <th className="px-6 py-4">Admin User</th>
                <th className="px-6 py-4">IP Address</th>
                <th className="px-6 py-4 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-slate-400">
                    Loading audit trail from Supabase...
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-slate-400">
                    No audit logs recorded yet.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center rounded px-2 py-0.5 text-[10px] font-mono font-bold ${
                          log.action === "CREATE"
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                            : log.action === "UPDATE"
                            ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                            : log.action === "ARCHIVE"
                            ? "bg-red-500/10 text-red-400 border border-red-500/20"
                            : "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                        }`}
                      >
                        {log.action} {log.entity}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-white">{log.user?.name || "System Admin"}</div>
                      <div className="text-[11px] text-slate-400">{log.user?.email}</div>
                    </td>
                    <td className="px-6 py-4 font-mono text-slate-400">
                      {log.ipAddress || "127.0.0.1"}
                    </td>
                    <td className="px-6 py-4 text-right text-slate-400 font-mono text-[11px]">
                      {new Date(log.createdAt).toLocaleString()}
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
