"use client";

import React, { useState, useEffect } from "react";
import { Tag as TagIcon, Plus, Save, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminTagsPage() {
  const [tags, setTags] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");

  const fetchTags = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/admin/tags");
      const data = await res.json();
      if (res.ok && data.tags) {
        setTags(data.tags);
      }
    } catch (err) {
      toast.error("Failed to load tags");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTags();
  }, []);

  const handleNameChange = (val: string) => {
    setName(val);
    setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !slug) {
      toast.error("Please enter tag name and slug");
      return;
    }

    try {
      setIsCreating(true);
      const res = await fetch("/api/admin/tags", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, slug }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to create tag");
      }

      toast.success(`Tag "#${name}" created!`);
      setName("");
      setSlug("");
      fetchTags();
    } catch (err: any) {
      toast.error(err.message || "Failed to save tag");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
          <TagIcon className="h-6 w-6 text-amber-400" />
          <span>Tags Master Data</span>
        </h1>
        <p className="text-xs text-slate-400">
          Manage dynamic search tags and taxonomy for prompt indexing.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Create Form */}
        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-slate-900/60 p-6 space-y-4 backdrop-blur-md h-fit">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Plus className="h-4 w-4 text-cyan-400" />
            <span>Add New Tag</span>
          </h2>

          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Tag Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Cyberpunk"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Slug *</label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="cyberpunk"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-xs font-mono text-amber-300 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isCreating}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 py-2.5 text-xs font-bold text-white shadow-md shadow-cyan-500/20 hover:opacity-95 disabled:opacity-50"
            >
              {isCreating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>Create Tag</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right: Tags Cloud List */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-slate-900/60 p-6 space-y-4 backdrop-blur-md">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">
            Available Tags ({tags.length})
          </h2>

          {isLoading ? (
            <p className="py-8 text-center text-xs text-slate-400">Loading tags from Supabase...</p>
          ) : (
            <div className="flex flex-wrap gap-2.5">
              {tags.map((tag) => (
                <div
                  key={tag.id}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2 text-xs font-medium text-slate-200"
                >
                  <span className="text-cyan-400">#{tag.name}</span>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-400">
                    {tag._count?.commands || 0}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
