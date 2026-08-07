"use client";

/**
 * Journal entry editor with autosave, AI prompts, and reflection generation.
 */

import React, { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, Tag, Save, Trash2, Lock, Globe, RefreshCw } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { journalService } from "@/services/journal.service";
import type { AiJournalPrompt } from "@/types";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/utils";

const TAG_SUGGESTIONS = ["stress", "work", "gratitude", "healing", "anxiety", "growth", "social", "rest", "relationships", "career"];

export function JournalEditor() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [isPrivate, setIsPrivate] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [prompts, setPrompts] = useState<AiJournalPrompt[]>([]);
  const [isLoadingPrompts, setIsLoadingPrompts] = useState(false);
  const [reflection, setReflection] = useState<string | null>(null);
  const [isGeneratingReflection, setIsGeneratingReflection] = useState(false);
  const autosaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load initial prompts
  useEffect(() => {
    setIsLoadingPrompts(true);
    journalService.getPrompts().then((p) => { setPrompts(p); setIsLoadingPrompts(false); });
  }, []);

  // Autosave after 2 seconds of inactivity
  const triggerAutosave = useCallback(() => {
    if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    if (!content.trim()) return;

    autosaveTimer.current = setTimeout(async () => {
      setIsSaving(true);
      try {
        await journalService.createJournal({ title: title || "Untitled", content, tags, isPrivate });
        setSavedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      } catch (e) { console.error(e); }
      finally { setIsSaving(false); }
    }, 2000);
  }, [title, content, tags, isPrivate]);

  useEffect(() => { triggerAutosave(); return () => { if (autosaveTimer.current) clearTimeout(autosaveTimer.current); }; }, [triggerAutosave]);

  const loadMorePrompts = () => {
    setIsLoadingPrompts(true);
    journalService.getPrompts().then((p) => { setPrompts(p); setIsLoadingPrompts(false); });
  };

  const handleSave = async () => {
    if (!content.trim()) return;
    setIsSaving(true);
    await journalService.createJournal({ title: title || "Untitled", content, tags, isPrivate });
    setIsSaving(false);
    router.push(ROUTES.JOURNAL);
  };

  const generateReflection = async () => {
    setIsGeneratingReflection(true);
    const r = await journalService.generateReflection("current");
    setReflection(r);
    setIsGeneratingReflection(false);
  };

  const toggleTag = (tag: string) => {
    setTags((prev) => prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link href={ROUTES.JOURNAL} className="p-2 rounded-xl hover:bg-secondary transition-colors text-muted hover:text-text" aria-label="Back to journal">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-text">New Entry</h1>
            {savedAt && !isSaving && <p className="text-xs text-muted">Saved at {savedAt}</p>}
            {isSaving && <p className="text-xs text-muted animate-pulse">Saving…</p>}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPrivate((v) => !v)}
            className={cn("flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition-colors", isPrivate ? "bg-gray-50 border-border text-muted" : "bg-blue-50 border-blue-200 text-blue-600")}
            aria-label={isPrivate ? "Private entry" : "Public entry"}
          >
            {isPrivate ? <Lock className="h-3 w-3" /> : <Globe className="h-3 w-3" />}
            {isPrivate ? "Private" : "Public"}
          </button>

          <Button onClick={handleSave} size="sm" isLoading={isSaving} className="gap-1.5">
            <Save className="h-4 w-4" />Save
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {/* AI Prompts */}
        <div className="bg-primary-50 border border-primary-100 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
              <p className="text-sm font-semibold text-primary">Writing prompts</p>
            </div>
            <button onClick={loadMorePrompts} className="p-1 rounded-lg hover:bg-primary-100 text-primary transition-colors" aria-label="Refresh prompts">
              <RefreshCw className={cn("h-3.5 w-3.5", isLoadingPrompts && "animate-spin")} />
            </button>
          </div>
          {isLoadingPrompts ? (
            <div className="space-y-2">{[1, 2, 3].map((i) => <div key={i} className="h-4 bg-primary-100 rounded animate-pulse" />)}</div>
          ) : (
            <div className="space-y-2">
              {prompts.map((prompt) => (
                <button
                  key={prompt.id}
                  onClick={() => setContent((prev) => prev ? prev + "\n\n" + prompt.prompt + "\n" : prompt.prompt + "\n")}
                  className="w-full text-left text-sm text-primary-800 hover:text-primary p-2 rounded-xl hover:bg-primary-100 transition-colors"
                >
                  "                  &ldquo;{prompt.prompt}&rdquo;"
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Title */}
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Entry title (optional)"
          className="w-full text-2xl font-semibold text-text placeholder:text-gray-300 bg-transparent border-none outline-none"
          aria-label="Entry title"
        />

        {/* Content */}
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write freely… There are no rules here, just your thoughts."
          rows={16}
          className="w-full text-base text-text placeholder:text-muted/60 leading-relaxed bg-transparent border-none outline-none resize-none"
          aria-label="Journal content"
        />

        {/* Tags */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Tag className="h-4 w-4 text-muted" aria-hidden="true" />
            <p className="text-sm font-medium text-muted">Tags</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {TAG_SUGGESTIONS.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={cn("text-xs px-3 py-1.5 rounded-full border transition-colors capitalize", tags.includes(tag) ? "bg-primary-500 text-white border-primary-500" : "border-border text-muted hover:border-primary/50")}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* AI Reflection */}
        {content.length > 100 && (
          <div className="pt-4 border-t border-border">
            <Button
              variant="soft"
              onClick={generateReflection}
              isLoading={isGeneratingReflection}
              className="gap-2 w-full"
            >
              <Sparkles className="h-4 w-4" />
              {isGeneratingReflection ? "Generating reflection…" : "Generate AI reflection"}
            </Button>

            {reflection && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 p-4 bg-primary-50 rounded-xl border border-primary-100"
              >
                <p className="text-xs font-semibold text-primary mb-2">AI Reflection</p>
                <p className="text-sm text-primary-800 italic leading-relaxed">&ldquo;{reflection}&rdquo;</p>
              </motion.div>
            )}
          </div>
        )}

        {/* Word count */}
        <p className="text-xs text-muted text-right">
          {content.split(/\s+/).filter(Boolean).length} words
        </p>
      </div>
    </div>
  );
}
