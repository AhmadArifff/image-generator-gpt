"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, User, Shield, PlusCircle, Database, Sparkles } from "lucide-react";
import { soundFX } from "@/lib/sound-fx";
import { toast } from "sonner";

interface AdminHeaderProps {
  userEmail?: string;
  userName?: string;
}

export function AdminHeader({
  userEmail = "admin@gptcommand.dev",
  userName = "Lead System Admin",
}: AdminHeaderProps) {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    try {
      soundFX.playClick();
      setIsLoggingOut(true);
      await fetch("/api/auth/logout", { method: "POST" });
      toast.success("Logged out successfully");
      router.push("/admin/login");
      router.refresh();
    } catch (err) {
      toast.error("Failed to logout");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="h-16 border-b border-white/10 bg-[#090D16]/80 backdrop-blur-xl px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Left: Environment & Database Status */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-xl border border-white/5 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-300">
          <Database className="h-3.5 w-3.5 text-cyan-400" />
          <span className="text-slate-400">Database:</span>
          <span className="font-mono font-bold text-cyan-300">Supabase AWS (Sydney)</span>
        </div>

        <div className="hidden md:flex items-center gap-1.5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-mono text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Pooler :6543 Active</span>
        </div>
      </div>

      {/* Right: Quick Action & User Card */}
      <div className="flex items-center gap-3.5">
        {/* Quick Add Button */}
        <Link
          href="/admin/commands/new"
          onClick={() => soundFX.playClick()}
          className="hidden sm:flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-md shadow-cyan-500/20 hover:opacity-95 transition-opacity"
        >
          <PlusCircle className="h-3.5 w-3.5" />
          <span>New Command</span>
        </Link>

        {/* User Info Capsule */}
        <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-slate-900/60 p-1.5 pl-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white shadow-sm font-bold text-xs">
            {userName.charAt(0)}
          </div>
          <div className="flex flex-col text-left pr-2">
            <span className="text-xs font-bold text-white leading-tight">{userName}</span>
            <span className="text-[10px] text-cyan-400 font-mono leading-tight">SUPERADMIN</span>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="flex items-center justify-center h-7 w-7 rounded-xl border border-red-500/20 bg-red-500/10 text-red-300 hover:bg-red-500/20 hover:text-white transition-colors"
            title="Sign Out"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
