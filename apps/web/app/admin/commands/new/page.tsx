"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { PlusCircle, ArrowLeft, Sliders, Save, Loader2, Plus, Trash2 } from "lucide-react";
import { ImageUploadDropzone } from "@/components/admin/ImageUploadDropzone";
import { toast } from "sonner";

export default function NewCommandPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [tags, setTags] = useState<any[]>([]);

  // Form State
  const [title, setTitle] = useState("");
  const [commandKey, setCommandKey] = useState("");
  const [slug, setSlug] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [description, setDescription] = useState("");
  const [promptTemplate, setPromptTemplate] = useState("");
  const [status, setStatus] = useState("PUBLISHED");
  const [isFeatured, setIsFeatured] = useState(false);
  const [beforeImageUrl, setBeforeImageUrl] = useState("");
  const [afterImageUrl, setAfterImageUrl] = useState("");
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
  const [params, setParams] = useState<{ key: string; label: string; default: string }[]>([
    { key: "Subject", label: "Target Subject", default: "" },
  ]);

  useEffect(() => {
    // Load categories and tags from API
    Promise.all([
      fetch("/api/admin/categories").then((r) => r.json()),
      fetch("/api/admin/tags").then((r) => r.json()),
    ]).then(([catData, tagData]) => {
      if (catData.categories) {
        setCategories(catData.categories);
        if (catData.categories.length > 0) setCategoryId(catData.categories[0].id);
      }
      if (tagData.tags) setTags(tagData.tags);
    });
  }, []);

  const handleCommandKeyChange = (val: string) => {
    let formatted = val.trim();
    if (!formatted.startsWith("/") && formatted.length > 0) {
      formatted = `/${formatted}`;
    }
    setCommandKey(formatted);

    // Auto-generate slug
    const generatedSlug = formatted
      .replace("/", "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");
    setSlug(generatedSlug);
  };

  const handleAddParam = () => {
    setParams([...params, { key: `Var${params.length + 1}`, label: "Parameter", default: "" }]);
  };

  const handleRemoveParam = (index: number) => {
    setParams(params.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!commandKey || !title || !promptTemplate || !beforeImageUrl || !afterImageUrl || !categoryId) {
      toast.error("Please fill in all required fields and upload both Before & After images.");
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch("/api/admin/commands", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          commandKey,
          title,
          slug,
          categoryId,
          description,
          promptTemplate,
          defaultParams: params,
          beforeImageUrl,
          afterImageUrl,
          status,
          isFeatured,
          tagIds: selectedTagIds,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to create command");
      }

      toast.success(`Command ${commandKey} created successfully!`);
      router.push("/admin/commands");
      router.refresh();
    } catch (err: any) {
      toast.error(err.message || "Failed to save command");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl pb-16">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/commands"
            className="rounded-lg border border-white/10 bg-slate-900 p-2 text-slate-400 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="text-xl font-extrabold text-white">Create New Prompt Command</h1>
            <p className="text-xs text-slate-400">Add a new specialized prompt to the live catalog.</p>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-cyan-500/20 hover:opacity-95 disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              <span>Publish Command</span>
            </>
          )}
        </button>
      </div>

      {/* Main Form Content */}
      <div className="space-y-6">
        {/* Basic Info Box */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 space-y-4 backdrop-blur-md">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">1. Basic Metadata</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Command Key *</label>
              <input
                type="text"
                required
                value={commandKey}
                onChange={(e) => handleCommandKeyChange(e.target.value)}
                placeholder="/isometricroom"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs font-mono font-bold text-cyan-400 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Title Name *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Cinematic Isometric Room"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Category * (Dynamic DB)</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white focus:border-cyan-400 focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Publication Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="PUBLISHED">Published</option>
                <option value="DRAFT">Draft</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Deskripsi singkat gaya visual..."
              className="w-full rounded-xl border border-white/10 bg-slate-950 p-3 text-xs text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Prompt Template & Dynamic Variables */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 space-y-4 backdrop-blur-md">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">2. Prompt Template & Variables</h2>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300">Prompt Template (Default) *</label>
              <span className="text-[11px] text-cyan-400 font-mono">Use [Placeholder] for variables</span>
            </div>
            <textarea
              rows={4}
              required
              value={promptTemplate}
              onChange={(e) => setPromptTemplate(e.target.value)}
              placeholder="Create a 3D isometric cutaway view of [Subject] with [Lighting]..."
              className="w-full rounded-xl border border-white/10 bg-slate-950 p-3 text-xs font-mono text-cyan-200 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          {/* Dynamic Parameters Builder */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Sliders className="h-3.5 w-3.5 text-cyan-400" />
                <span>Configured Parameters</span>
              </label>
              <button
                type="button"
                onClick={handleAddParam}
                className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 font-semibold"
              >
                <Plus className="h-3.5 w-3.5" /> Add Variable
              </button>
            </div>

            <div className="space-y-2">
              {params.map((p, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <input
                    type="text"
                    placeholder="Variable Key (e.g. Subject)"
                    value={p.key}
                    onChange={(e) => {
                      const updated = [...params];
                      updated[idx].key = e.target.value;
                      setParams(updated);
                    }}
                    className="flex-1 rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-xs font-mono text-cyan-300"
                  />
                  <input
                    type="text"
                    placeholder="Label (e.g. Main Object)"
                    value={p.label}
                    onChange={(e) => {
                      const updated = [...params];
                      updated[idx].label = e.target.value;
                      setParams(updated);
                    }}
                    className="flex-1 rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-xs text-white"
                  />
                  <input
                    type="text"
                    placeholder="Default Value"
                    value={p.default}
                    onChange={(e) => {
                      const updated = [...params];
                      updated[idx].default = e.target.value;
                      setParams(updated);
                    }}
                    className="flex-1 rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-xs text-slate-300"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveParam(idx)}
                    className="p-2 text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Media Assets (Before & After Dropzones) */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 space-y-4 backdrop-blur-md">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">
            3. Comparison Media Assets (Supabase Bucket)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ImageUploadDropzone
              label="Before Image (Original Reference Photo)"
              value={beforeImageUrl}
              onChange={setBeforeImageUrl}
              folder="commands/before"
            />

            <ImageUploadDropzone
              label="After Image (AI Generated Result)"
              value={afterImageUrl}
              onChange={setAfterImageUrl}
              folder="commands/after"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
