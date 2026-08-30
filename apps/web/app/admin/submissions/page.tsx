"use client";

import React, { useState, useEffect } from "react";
import { Inbox, CheckCircle, XCircle, Loader2, Sparkles, User, Mail, ShieldCheck } from "lucide-react";
import { soundFX } from "@/lib/sound-fx";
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
      soundFX.playClick();
      setActionLoadingId(id);
      const res = await fetch(`/api/admin/submissions/${id}/approve`, { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to approve");

      soundFX.playCopySuccess();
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
      soundFX.playClick();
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
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-white/5 pb-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-0.5 text-xs font-mono font-bold text-amber-300 mb-2">
          <span>COMMUNITY MODERATION</span>
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
          <Inbox className="h-6 w-6 text-amber-400" />
          <span>Community Submissions Queue</span>
        </h1>
        <p className="text-xs text-slate-400">
          Review, approve, or reject prompt commands submitted by the community with 1-click live publishing.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {["PENDING", "APPROVED", "REJECTED", "ALL"].map((st) => (
          <button
            key={st}
            onClick={() => {
              soundFX.playClick();
              setStatusFilter(st);
            }}
            className={`rounded-xl px-4 py-2 text-xs font-bold border transition-all ${
              statusFilter === st
                ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-md shadow-cyan-500/10"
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
          <div className="py-16 text-center text-xs text-slate-400">
            <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2 text-cyan-400" />
            Loading submissions from Supabase...
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-16 text-center text-xs text-slate-400 space-y-2">
            <ShieldCheck className="h-8 w-8 text-slate-500 mx-auto" />
            <h3 className="text-sm font-bold text-white">No submissions in this queue</h3>
            <p className="text-slate-500">All community proposals have been reviewed.</p>
          </div>
        ) : (
          filtered.map((sub) => (
            <div
              key={sub.id}
              className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 space-y-4 backdrop-blur-xl shadow-xl hover:border-cyan-500/30 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-cyan-500/15 px-3 py-1 font-mono text-xs font-bold text-cyan-300 border border-cyan-500/30">
                    {sub.commandKey}
                  </span>
                  <span className="text-base font-bold text-white">{sub.title}</span>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1.5 bg-slate-950 px-3 py-1 rounded-xl border border-white/5">
                    <User className="h-3.5 w-3.5 text-cyan-400" />
                    <span className="text-slate-300 font-semibold">{sub.authorName}</span>
                  </span>
                  {sub.authorEmail && (
                    <span className="hidden md:flex items-center gap-1 text-slate-500 font-mono text-[11px]">
                      <Mail className="h-3 w-3" />
                      {sub.authorEmail}
                    </span>
                  )}
                </div>
              </div>

              {/* Prompt Template */}
              <div className="rounded-2xl border border-white/5 bg-slate-950 p-4 font-mono text-xs text-cyan-200/90 leading-relaxed shadow-inner">
                <span className="text-cyan-400 font-bold mr-2">{sub.commandKey}</span>
                {sub.promptTemplate.replace(new RegExp(`^\\s*${sub.commandKey}\\s*`), "")}
              </div>

              {/* Bottom Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <span className="text-[11px] text-slate-500 font-mono">
                  Submitted on {new Date(sub.createdAt).toLocaleString()}
                </span>

                {sub.status === "PENDING" && (
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => handleReject(sub.id)}
                      disabled={actionLoadingId === sub.id}
                      className="flex items-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-bold text-red-300 hover:bg-red-500/20 transition-colors"
                    >
                      <XCircle className="h-4 w-4" /> Reject
                    </button>

                    <button
                      onClick={() => handleApprove(sub.id, sub.commandKey)}
                      disabled={actionLoadingId === sub.id}
                      className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-2 text-xs font-bold text-white shadow-lg shadow-emerald-500/25 hover:opacity-95 transition-opacity"
                    >
                      {actionLoadingId === sub.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <CheckCircle className="h-4 w-4" />
                      )}
                      <span>Approve & Publish to Catalog</span>
                    </button>
                  </div>
                )}

                {sub.status === "APPROVED" && (
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle className="h-4 w-4" /> Live in Catalog
                  </span>
                )}

                {sub.status === "REJECTED" && (
                  <span className="text-xs font-bold text-red-400 flex items-center gap-1.5">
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
