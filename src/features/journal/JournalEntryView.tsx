"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, Tag, Lock, Globe, Trash2, Edit3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { journalService } from "@/services/journal.service";
import type { JournalEntry } from "@/types";
import { ROUTES, MOOD_EMOJIS } from "@/constants";
import { formatDate } from "@/lib/utils";
import { CardSkeleton } from "@/components/ui/skeleton";
import { useRouter } from "next/navigation";

export function JournalEntryView({ entryId }: { entryId: string }) {
  const router = useRouter();
  const [entry, setEntry] = useState<JournalEntry | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [reflection, setReflection] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    journalService.getJournalById(entryId).then((data) => {
      setEntry(data);
      if (data.aiReflection) setReflection(data.aiReflection);
      setIsLoading(false);
    }).catch(() => { router.push(ROUTES.JOURNAL); });
  }, [entryId, router]);

  const handleDelete = async () => {
    if (!confirm("Delete this journal entry?")) return;
    await journalService.deleteJournal(entryId);
    router.push(ROUTES.JOURNAL);
  };

  const handleGenerateReflection = async () => {
    setIsGenerating(true);
    const r = await journalService.generateReflection(entryId);
    setReflection(r);
    setIsGenerating(false);
  };

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-4">
        <CardSkeleton className="h-12" />
        <CardSkeleton className="h-96" />
      </div>
    );
  }

  if (!entry) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Link href={ROUTES.JOURNAL} className="p-2 rounded-xl hover:bg-secondary text-muted hover:text-text transition-colors" aria-label="Back">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex items-center gap-2">
          {entry.isPrivate
            ? <Lock className="h-4 w-4 text-muted" aria-label="Private" />
            : <Globe className="h-4 w-4 text-muted" aria-label="Public" />
          }
          <button className="p-2 rounded-xl hover:bg-secondary text-muted hover:text-text transition-colors" aria-label="Edit entry">
            <Edit3 className="h-4 w-4" />
          </button>
          <button onClick={handleDelete} className="p-2 rounded-xl hover:bg-red-50 text-muted hover:text-red-500 transition-colors" aria-label="Delete entry">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Entry */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-6">
          {entry.mood && (
            <span className="text-2xl mr-2" aria-hidden="true">
              {MOOD_EMOJIS[entry.mood as keyof typeof MOOD_EMOJIS]}
            </span>
          )}
          <h1 className="text-2xl font-bold text-text mt-2 mb-1">{entry.title}</h1>
          <p className="text-sm text-muted">
            {formatDate(entry.createdAt, "EEEE, MMMM d, yyyy · h:mm a")} · {entry.wordCount} words
          </p>
        </div>

        {/* Content */}
        <div className="prose-heylo mb-8">
          {entry.content.split("\n\n").map((para, i) => (
            <p key={i} className="text-text leading-relaxed mb-4">
              {para}
            </p>
          ))}
        </div>

        {/* Tags */}
        {entry.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-8">
            <Tag className="h-4 w-4 text-muted" aria-hidden="true" />
            {entry.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="capitalize">{tag}</Badge>
            ))}
          </div>
        )}

        {/* AI Reflection */}
        <div>
          {reflection ? (
            <Card className="bg-primary-50 border-primary-100">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
                  <p className="text-sm font-semibold text-primary">AI Reflection</p>
                </div>
                <p className="text-sm text-primary-800 italic leading-relaxed">&ldquo;{reflection}&rdquo;</p>
              </CardContent>
            </Card>
          ) : (
            <Button
              variant="soft"
              onClick={handleGenerateReflection}
              isLoading={isGenerating}
              className="gap-2"
            >
              <Sparkles className="h-4 w-4" />
              {isGenerating ? "Generating reflection…" : "Generate AI Reflection"}
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
