"use client";

import React, { useState } from "react";
import { X, Sparkles, Send, Loader2, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";

interface CommunitySubmitModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: { id: string; name: string; slug: string }[];
}

export function CommunitySubmitModal({
  isOpen,
  onClose,
  categories,
}: CommunitySubmitModalProps) {
  const [commandKey, setCommandKey] = useState("");
  const [title, setTitle] = useState("");
  const [promptTemplate, setPromptTemplate] = useState("");
  const [categoryId, setCategoryId] = useState(categories[0]?.id || "");
  const [modelTarget, setModelTarget] = useState("CHATGPT");
  const [submitterName, setSubmitterName] = useState("");
  const [submitterEmail, setSubmitterEmail] = useState("");
  const [exampleImageUrl, setExampleImageUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!commandKey || !title || !promptTemplate) {
      toast.error("Please fill in the required fields");
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch("/api/community/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          commandKey: commandKey.startsWith("/") ? commandKey : `/${commandKey}`,
          title,
          promptTemplate,
          categoryId: categoryId || undefined,
          modelTarget,
          submitterName: submitterName || "Anonymous Creator",
          submitterEmail: submitterEmail || undefined,
          exampleImageUrl: exampleImageUrl || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Submission failed");
      }

      toast.success("Prompt submitted successfully for admin review!");
      onClose();
      // Reset form
      setCommandKey("");
      setTitle("");
      setPromptTemplate("");
      setSubmitterName("");
      setSubmitterEmail("");
      setExampleImageUrl("");
    } catch (err: any) {
      toast.error(err.message || "Failed to submit prompt");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-[#0F172A] p-6 shadow-2xl animate-in zoom-in-95 duration-150 space-y-5">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 shadow-md shadow-cyan-500/25">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white">Submit a Prompt Command</h2>
              <p className="text-xs text-slate-400">Share your AI image generation prompt with the community.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Submit Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-slate-300">Command Key *</label>
              <input
                type="text"
                required
                value={commandKey}
                onChange={(e) => setCommandKey(e.target.value)}
                placeholder="/origamistyle"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 font-mono font-bold text-cyan-400 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-300">Prompt Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Intricate Origami Art"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-slate-300">Category</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white focus:border-cyan-400 focus:outline-none"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-300">Target Model</label>
              <select
                value={modelTarget}
                onChange={(e) => setModelTarget(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="CHATGPT">ChatGPT DALL-E 3</option>
                <option value="MIDJOURNEY">Midjourney v6</option>
                <option value="FLUX">Flux.1 Schnell/Dev</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="font-semibold text-slate-300">Prompt Template *</label>
              <span className="text-[10px] font-mono text-cyan-400">Use [Subject] as variable</span>
            </div>
            <textarea
              rows={3}
              required
              value={promptTemplate}
              onChange={(e) => setPromptTemplate(e.target.value)}
              placeholder="Folded Japanese origami paper sculpture of [Subject], intricate paper textures, studio soft lighting..."
              className="w-full rounded-xl border border-white/10 bg-slate-950 p-2.5 font-mono text-cyan-200 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-slate-300">Your Name (Optional)</label>
              <input
                type="text"
                value={submitterName}
                onChange={(e) => setSubmitterName(e.target.value)}
                placeholder="e.g. Alex"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-300">Your Email (Optional)</label>
              <input
                type="email"
                value={submitterEmail}
                onChange={(e) => setSubmitterEmail(e.target.value)}
                placeholder="alex@example.com"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-300 flex items-center gap-1">
              <ImageIcon className="h-3.5 w-3.5 text-slate-400" />
              <span>Example Output Image URL (Optional)</span>
            </label>
            <input
              type="url"
              value={exampleImageUrl}
              onChange={(e) => setExampleImageUrl(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/10 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-md shadow-cyan-500/20 hover:opacity-95 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5" />
                  <span>Submit Prompt</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
