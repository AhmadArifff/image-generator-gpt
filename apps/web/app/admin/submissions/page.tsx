"use client";

import React, { useState, useEffect } from "react";
import { Inbox, CheckCircle, XCircle, Loader2, Sparkles, User, Mail } from "lucide-react";
import { toast } from "sonner";

export default function AdminSubmissionsPage() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [statusFilter, setStatusFilter] = useState("PENDING");
  const [isLoading, setIsLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  const fetchSubmissions = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/admin/submissions");
      const data = await res.json();
      if (res.ok && data.submissions) {
        setSubmissions(data.submissions);
      }
    } catch (err) {
      toast.error("Failed to load community submissions");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const handleApprove = async (id: string, commandKey: string) => {
    try {
      setActionLoadingId(id);
      const res = await fetch(`/api/admin/submissions/${id}/approve`, { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to approve");

      toast.success(`Approved & published ${commandKey}!`);
      fetchSubmissions();
    } catch (err: any) {
      toast.error(err.message || "Failed to approve");
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleReject = async (id: string) => {
    const reason = prompt("Enter rejection reason (optional):") || "Does not meet quality standards";
    try {
      setActionLoadingId(id);
      const res = await fetch(`/api/admin/submissions/${id}/reject`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rejectionReason: reason }),
      });
      if (!res.ok) throw new Error("Failed to reject");

      toast.success("Submission rejected");
      fetchSubmissions();
    } catch (err: any) {
      toast.error(err.message || "Failed to reject");
    } finally {
      setActionLoadingId(null);
    }
  };

  const filtered = submissions.filter((s) => {
    if (statusFilter === "ALL") return true;
    return s.status === statusFilter;
  });

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
          <Inbox className="h-6 w-6 text-cyan-400" />
          <span>Community Submissions Moderation Queue</span>
        </h1>
        <p className="text-xs text-slate-400">
          Review, approve, or reject prompt commands submitted by the community.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-white/5 pb-4">
        {["PENDING", "APPROVED", "REJECTED", "ALL"].map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition-all ${
              statusFilter === st
                ? "bg-cyan-500/20 border-cyan-400 text-cyan-300"
                : "bg-slate-900/60 border-white/5 text-slate-400 hover:border-white/20"
            }`}
          >
            {st} ({submissions.filter((s) => (st === "ALL" ? true : s.status === st)).length})
          </button>
        ))}
      </div>

      {/* Submissions List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="py-12 text-center text-xs text-slate-400">
            <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2 text-cyan-400" />
            Loading submissions...
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-12 text-center text-xs text-slate-400">
            No submissions in this queue.
          </div>
        ) : (
          filtered.map((sub) => (
            <div
              key={sub.id}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 space-y-4 backdrop-blur-md"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="rounded bg-cyan-500/10 px-2 py-0.5 font-mono text-xs font-bold text-cyan-400 border border-cyan-500/20">
                    {sub.commandKey}
                  </span>
                  <span className="text-sm font-bold text-white">{sub.title}</span>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <User className="h-3.5 w-3.5" />
                    {sub.authorName}
                  </span>
                  {sub.authorEmail && (
                    <span className="flex items-center gap-1">
                      <Mail className="h-3.5 w-3.5" />
                      {sub.authorEmail}
                    </span>
                  )}
                </div>
              </div>

              {/* Prompt Template */}
              <div className="rounded-xl border border-white/5 bg-slate-950 p-3 font-mono text-xs text-cyan-200">
                {sub.promptTemplate}
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-slate-500 font-mono">
                  Submitted: {new Date(sub.createdAt).toLocaleString()}
                </span>

                {sub.status === "PENDING" && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleReject(sub.id)}
                      disabled={actionLoadingId === sub.id}
                      className="flex items-center gap-1.5 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-400 hover:bg-red-500/20"
                    >
                      <XCircle className="h-3.5 w-3.5" /> Reject
                    </button>

                    <button
                      onClick={() => handleApprove(sub.id, sub.commandKey)}
                      disabled={actionLoadingId === sub.id}
                      className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-1.5 text-xs font-bold text-white shadow-md shadow-emerald-500/20 hover:opacity-95"
                    >
                      {actionLoadingId === sub.id ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <CheckCircle className="h-3.5 w-3.5" />
                      )}
                      <span>Approve & Publish</span>
                    </button>
                  </div>
                )}

                {sub.status === "APPROVED" && (
                  <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                    <CheckCircle className="h-4 w-4" /> Published to Catalog
                  </span>
                )}

                {sub.status === "REJECTED" && (
                  <span className="text-xs font-semibold text-red-400 flex items-center gap-1">
                    <XCircle className="h-4 w-4" /> Rejected ({sub.adminNote || "Does not meet standards"})
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
