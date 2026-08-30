"use client";

import React, { useState, useEffect } from "react";
import { Layers, Plus, Save, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");

  const fetchCategories = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/admin/categories");
      const data = await res.json();
      if (res.ok && data.categories) {
        setCategories(data.categories);
      }
    } catch (err) {
      toast.error("Failed to load categories");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleNameChange = (val: string) => {
    setName(val);
    setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !slug) {
      toast.error("Please enter category name and slug");
      return;
    }

    try {
      setIsCreating(true);
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, slug, description, orderIndex: categories.length + 1 }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to create category");
      }

      toast.success(`Category "${name}" created!`);
      setName("");
      setSlug("");
      setDescription("");
      fetchCategories();
    } catch (err: any) {
      toast.error(err.message || "Failed to save category");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
          <Layers className="h-6 w-6 text-indigo-400" />
          <span>Categories Master Data (Zero Hardcoded)</span>
        </h1>
        <p className="text-xs text-slate-400">
          Manage dynamic categories for prompt commands at runtime without code deployment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Create Form */}
        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-slate-900/60 p-6 space-y-4 backdrop-blur-md h-fit">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Plus className="h-4 w-4 text-cyan-400" />
            <span>Add New Category</span>
          </h2>

          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Category Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Robotics & Automation"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Slug (URL Key) *</label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="robotics-automation"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-xs font-mono text-cyan-300 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Description</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Deskripsi kategori..."
                className="w-full rounded-xl border border-white/10 bg-slate-950 p-2.5 text-xs text-white focus:border-cyan-400 focus:outline-none"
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
                  <span>Create Category</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right: Datatable List */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-slate-900/60 p-6 space-y-4 backdrop-blur-md">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">
            Active Categories ({categories.length})
          </h2>

          <div className="divide-y divide-white/5">
            {isLoading ? (
              <p className="py-8 text-center text-xs text-slate-400">Loading categories from Supabase...</p>
            ) : categories.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-400">No categories found.</p>
            ) : (
              categories.map((cat) => (
                <div key={cat.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">{cat.name}</span>
                      <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-mono text-slate-400">
                        {cat.slug}
                      </span>
                    </div>
                    {cat.description && (
                      <p className="text-[11px] text-slate-400">{cat.description}</p>
                    )}
                  </div>
                  <span className="rounded-full bg-cyan-500/10 px-2.5 py-1 text-[11px] font-mono text-cyan-400 border border-cyan-500/20">
                    {cat._count?.commands || 0} cmds
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
