"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Loader2, Plus, Trash2, Sliders, History } from "lucide-react";
import { ImageUploadDropzone } from "@/components/admin/ImageUploadDropzone";
import { toast } from "sonner";

export default function EditCommandPage() {
  const router = useRouter();
  const paramsHook = useParams();
  const id = paramsHook?.id as string;

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);

  // Form State
  const [title, setTitle] = useState("");
  const [commandKey, setCommandKey] = useState("");
  const [slug, setSlug] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [description, setDescription] = useState("");
  const [promptTemplate, setPromptTemplate] = useState("");
  const [changelogNote, setChangelogNote] = useState("");
  const [status, setStatus] = useState("PUBLISHED");
  const [isFeatured, setIsFeatured] = useState(false);
  const [beforeImageUrl, setBeforeImageUrl] = useState("");
  const [afterImageUrl, setAfterImageUrl] = useState("");
  const [revisionVersion, setRevisionVersion] = useState(1);
  const [params, setParams] = useState<{ key: string; label: string; default: string }[]>([]);

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/categories").then((r) => r.json()),
      fetch(`/api/admin/commands/${id}`).then((r) => r.json()),
    ]).then(([catData, cmdData]) => {
      if (catData.categories) setCategories(catData.categories);
      if (cmdData.command) {
        const cmd = cmdData.command;
        setTitle(cmd.title);
        setCommandKey(cmd.commandKey);
        setSlug(cmd.slug);
        setCategoryId(cmd.categoryId);
        setDescription(cmd.description);
        setPromptTemplate(cmd.promptTemplate);
        setStatus(cmd.status);
        setIsFeatured(cmd.isFeatured);
        setBeforeImageUrl(cmd.beforeImageUrl);
        setAfterImageUrl(cmd.afterImageUrl);
        setRevisionVersion(cmd.revisionVersion);
        if (cmd.defaultParams) setParams(cmd.defaultParams);
      }
      setIsLoading(false);
    });
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);
      const res = await fetch(`/api/admin/commands/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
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
          changelogNote,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update command");
      }

      toast.success(`Updated ${commandKey} successfully!`);
      router.push("/admin/commands");
      router.refresh();
    } catch (err: any) {
      toast.error(err.message || "Failed to update command");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24 text-slate-400">
        <Loader2 className="h-6 w-6 animate-spin mr-2" />
        <span>Loading command data...</span>
      </div>
    );
  }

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
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-white">Edit Command: {commandKey}</h1>
              <span className="rounded bg-indigo-500/10 px-2 py-0.5 text-[11px] font-mono text-indigo-400 border border-indigo-500/20">
                v{revisionVersion}
              </span>
            </div>
            <p className="text-xs text-slate-400">Update prompt template, parameters, or comparison assets.</p>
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
              <span>Saving Changes...</span>
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              <span>Save Changes</span>
            </>
          )}
        </button>
      </div>

      {/* Main Form Fields */}
      <div className="space-y-6">
        <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 space-y-4 backdrop-blur-md">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">1. Basic Metadata</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Command Key (Immutable)</label>
              <input
                type="text"
                disabled
                value={commandKey}
                className="w-full rounded-xl border border-white/5 bg-slate-950/50 px-3.5 py-2.5 text-xs font-mono font-bold text-slate-500 cursor-not-allowed"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Title Name *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Category *</label>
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
              <label className="text-xs font-semibold text-slate-300">Status</label>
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
              className="w-full rounded-xl border border-white/10 bg-slate-950 p-3 text-xs text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Prompt Template & Revision Note */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 space-y-4 backdrop-blur-md">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">2. Prompt Template & Versioning</h2>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Prompt Template *</label>
            <textarea
              rows={4}
              required
              value={promptTemplate}
              onChange={(e) => setPromptTemplate(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-950 p-3 text-xs font-mono text-cyan-200 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <History className="h-3.5 w-3.5 text-indigo-400" />
              <span>Changelog Note (Reason for revision)</span>
            </label>
            <input
              type="text"
              value={changelogNote}
              onChange={(e) => setChangelogNote(e.target.value)}
              placeholder="e.g. Improved lighting parameters for DALL-E 3"
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-xs text-slate-300 focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Media Dropzones */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 space-y-4 backdrop-blur-md">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">
            3. Comparison Media Assets
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ImageUploadDropzone
              label="Before Image (Original)"
              value={beforeImageUrl}
              onChange={setBeforeImageUrl}
              folder="commands/before"
            />

            <ImageUploadDropzone
              label="After Image (AI Result)"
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
