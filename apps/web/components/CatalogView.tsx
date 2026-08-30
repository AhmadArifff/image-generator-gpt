"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Search, Sparkles, Filter, SlidersHorizontal, Tag as TagIcon, Bookmark, Terminal } from "lucide-react";
import { CommandCard } from "./CommandCard";
import { VariableModal } from "./VariableModal";
import { CommandPalette } from "./CommandPalette";
import { CommunitySubmitModal } from "./CommunitySubmitModal";
import { BookmarkVault } from "./BookmarkVault";
import { CustomGPTSetupModal } from "./CustomGPTSetupModal";
import { Navbar } from "./Navbar";
import { HeroShowcase } from "./HeroShowcase";
import { soundFX } from "@/lib/sound-fx";
import type { CommandDTO } from "@gptcommand/shared";
import { toast } from "sonner";

interface CategoryOption {
  id: string;
  name: string;
  slug: string;
}

interface CatalogViewProps {
  initialCommands: CommandDTO[];
  categories: CategoryOption[];
}

export function CatalogView({ initialCommands, categories }: CatalogViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isBookmarkVaultOpen, setIsBookmarkVaultOpen] = useState(false);
  const [isCustomGPTSetupOpen, setIsCustomGPTSetupOpen] = useState(false);
  const [selectedCommandForModal, setSelectedCommandForModal] = useState<CommandDTO | null>(null);

  // LocalStorage Bookmarks
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("gptcommand_saved_prompts");
      if (saved) {
        setBookmarkedIds(JSON.parse(saved));
      }
    } catch {}
  }, []);

  const toggleBookmark = (cmd: CommandDTO) => {
    let updated: string[];
    if (bookmarkedIds.includes(cmd.id)) {
      updated = bookmarkedIds.filter((id) => id !== cmd.id);
      toast.info(`Removed ${cmd.commandKey} from saved vault`);
    } else {
      updated = [...bookmarkedIds, cmd.id];
      toast.success(`Saved ${cmd.commandKey} to offline vault!`);
    }
    setBookmarkedIds(updated);
    try {
      localStorage.setItem("gptcommand_saved_prompts", JSON.stringify(updated));
    } catch {}
  };

  const bookmarkedCommands = useMemo(() => {
    return initialCommands.filter((c) => bookmarkedIds.includes(c.id));
  }, [initialCommands, bookmarkedIds]);

  // Filter commands
  const filteredCommands = useMemo(() => {
    return initialCommands.filter((cmd) => {
      // Category filter
      if (selectedCategory !== "all" && cmd.category?.slug !== selectedCategory) {
        return false;
      }
      // Search filter
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const matchesKey = cmd.commandKey.toLowerCase().includes(query);
        const matchesTitle = cmd.title.toLowerCase().includes(query);
        const matchesDesc = cmd.description.toLowerCase().includes(query);
        const matchesTags = cmd.tags?.some((t) => t.tag.name.toLowerCase().includes(query));
        return matchesKey || matchesTitle || matchesDesc || matchesTags;
      }
      return true;
    });
  }, [initialCommands, selectedCategory, searchQuery]);

  const featuredCommand = initialCommands.find((c) => c.isFeatured) || initialCommands[0];

  return (
    <div className="min-h-screen bg-[#090D16] text-white flex flex-col">
      {/* Navigation */}
      <Navbar
        onOpenPalette={() => setIsPaletteOpen(true)}
        onOpenSubmitModal={() => setIsSubmitModalOpen(true)}
        onOpenBookmarkVault={() => setIsBookmarkVaultOpen(true)}
        onOpenCustomGPTSetup={() => setIsCustomGPTSetupOpen(true)}
        bookmarkCount={bookmarkedIds.length}
      />

      {/* Hero Section with 3D Canvas & Interactive ChatGPT Simulator */}
      <HeroShowcase
        featuredCommand={featuredCommand}
        onOpenPalette={() => setIsPaletteOpen(true)}
        onOpenCustomGPTSetup={() => setIsCustomGPTSetupOpen(true)}
      />

      {/* Catalog Main Content */}
      <main id="catalog" className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-white/5 pb-6">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-cyan-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search prompts (e.g. exploded, xray, blueprint)..."
              className="w-full rounded-xl border border-white/10 bg-slate-900/80 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs / Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                soundFX.playClick();
                setSelectedCategory("all");
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold border transition-all ${
                selectedCategory === "all"
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-sm shadow-cyan-500/20"
                  : "bg-slate-900/60 border-white/5 text-slate-400 hover:border-white/20"
              }`}
            >
              All ({initialCommands.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  soundFX.playClick();
                  setSelectedCategory(cat.slug);
                }}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold border transition-all ${
                  selectedCategory === cat.slug
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-sm shadow-cyan-500/20"
                    : "bg-slate-900/60 border-white/5 text-slate-400 hover:border-white/20"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Showing {filteredCommands.length} of {initialCommands.length} prompt commands</span>
          {selectedCategory !== "all" && (
            <span className="text-cyan-400 font-medium">
              Category: {categories.find((c) => c.slug === selectedCategory)?.name}
            </span>
          )}
        </div>

        {/* Catalog 3D Tilt Grid */}
        {filteredCommands.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCommands.map((command) => (
              <CommandCard
                key={command.id}
                command={command}
                isBookmarked={bookmarkedIds.includes(command.id)}
                onToggleBookmark={toggleBookmark}
                onCustomize={(cmd) => setSelectedCommandForModal(cmd)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-12 text-center space-y-3">
            <Sparkles className="mx-auto h-8 w-8 text-cyan-400 opacity-60" />
            <h3 className="text-base font-bold text-white">No prompt commands found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Try adjusting your search query or choosing another category filter.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700"
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      {/* Global Command Palette */}
      <CommandPalette
        commands={initialCommands}
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onSelectCommand={(cmd) => setSelectedCommandForModal(cmd)}
      />

      {/* Variable Customization Modal */}
      <VariableModal
        command={selectedCommandForModal}
        isOpen={!!selectedCommandForModal}
        onClose={() => setSelectedCommandForModal(null)}
      />

      {/* Community Submit Modal */}
      <CommunitySubmitModal
        categories={categories}
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
      />

      {/* Master Custom GPT Setup Modal */}
      <CustomGPTSetupModal
        isOpen={isCustomGPTSetupOpen}
        onClose={() => setIsCustomGPTSetupOpen(false)}
      />

      {/* Offline Bookmark Vault Drawer */}
      <BookmarkVault
        isOpen={isBookmarkVaultOpen}
        onClose={() => setIsBookmarkVaultOpen(false)}
        bookmarkedCommands={bookmarkedCommands}
        onRemoveBookmark={(id) => {
          const updated = bookmarkedIds.filter((bid) => bid !== id);
          setBookmarkedIds(updated);
          localStorage.setItem("gptcommand_saved_prompts", JSON.stringify(updated));
        }}
        onSelectCommand={(cmd) => setSelectedCommandForModal(cmd)}
      />

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#05070D] py-8 mt-16 text-center text-xs text-slate-500 space-y-2">
        <p>© 2026 gptcommand. Built with Next.js 14, Supabase PostgreSQL, and Tailwind CSS.</p>
        <p className="text-slate-600">Transform regular photos into extraordinary AI prompt masterpieces.</p>
      </footer>
    </div>
  );
}
