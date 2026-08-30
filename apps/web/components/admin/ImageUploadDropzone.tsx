"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { UploadCloud, X, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface ImageUploadDropzoneProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  description?: string;
}

export function ImageUploadDropzone({
  label,
  value,
  onChange,
  folder = "commands",
  description = "PNG, JPG, or WEBP (Max 5MB)"
}: ImageUploadDropzoneProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadFile = async (file: File) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload a valid image file (PNG, JPG, WEBP)");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image file size exceeds 5MB limit");
      return;
    }

    try {
      setIsUploading(true);
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok || !data.url) {
        throw new Error(data.error || "Failed to upload image");
      }

      onChange(data.url);
      toast.success(`${label} uploaded successfully!`);
    } catch (err: any) {
      toast.error(err.message || "Failed to upload image to Supabase");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleUploadFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-slate-300">{label}</label>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-[11px] text-red-400 hover:text-red-300 flex items-center gap-1"
          >
            <X className="h-3 w-3" /> Remove Image
          </button>
        )}
      </div>

      {value ? (
        <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-cyan-500/30 bg-slate-950 group">
          <Image
            src={value}
            alt={label}
            fill
            sizes="400px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
            >
              Replace
            </button>
            <button
              type="button"
              onClick={() => onChange("")}
              className="rounded-lg bg-red-600/80 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-600"
            >
              Delete
            </button>
          </div>
          <div className="absolute bottom-2 left-2 rounded bg-black/70 px-2 py-0.5 text-[10px] text-cyan-300 backdrop-blur-md">
            Uploaded
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 border-dashed transition-all cursor-pointer ${
            isDragging
              ? "border-cyan-400 bg-cyan-500/10"
              : "border-white/10 bg-slate-950/60 hover:border-cyan-500/30 hover:bg-slate-900/60"
          }`}
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-2 py-4">
              <Loader2 className="h-8 w-8 text-cyan-400 animate-spin" />
              <span className="text-xs text-slate-300 font-medium">Uploading to Supabase CDN...</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 text-center py-2">
              <div className="rounded-full bg-slate-800 p-3 text-cyan-400 shadow-inner">
                <UploadCloud className="h-6 w-6" />
              </div>
              <p className="text-xs font-medium text-slate-200">
                <span className="text-cyan-400 font-semibold">Click to upload</span> or drag and drop
              </p>
              <p className="text-[11px] text-slate-400">{description}</p>
            </div>
          )}
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            handleUploadFile(e.target.files[0]);
          }
        }}
        className="hidden"
      />
    </div>
  );
}
