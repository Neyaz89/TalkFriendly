"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Plus, Search, Tag, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { journalService } from "@/services/journal.service";
import type { JournalEntry } from "@/types";
import { ROUTES, MOOD_EMOJIS } from "@/constants";
import { smartDate, truncate } from "@/lib/utils";
import { CardSkeleton } from "@/components/ui/skeleton";

const ALL_TAGS = ["stress", "work", "gratitude", "healing", "anxiety", "growth", "social", "rest"];

export function JournalListView() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  useEffect(() => {
    journalService.getJournals({ query: search, tags: selectedTag ? [selectedTag] : undefined })
      .then((data) => { setEntries(data.entries); setIsLoading(false); });
  }, [search, selectedTag]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text">Journal</h1>
          <p className="text-sm text-muted mt-0.5">{entries.length} entries</p>
        </div>
        <Button asChild className="gap-2">
          <Link href={ROUTES.JOURNAL_NEW}><Plus className="h-4 w-4" />New entry</Link>
        </Button>
      </div>

      {/* Search + Tags */}
      <div className="space-y-3 mb-6">
        <Input
          placeholder="Search your journal…"
          leftIcon={<Search className="h-4 w-4" />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedTag(null)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${!selectedTag ? "bg-primary-500 text-white border-primary-500" : "border-border text-muted hover:border-primary/50"}`}
          >
            All
          </button>
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors capitalize ${selectedTag === tag ? "bg-primary-500 text-white border-primary-500" : "border-border text-muted hover:border-primary/50"}`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Entries */}
      {isLoading ? (
        <div className="space-y-4">{Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)}</div>
      ) : entries.length === 0 ? (
        <div className="text-center py-20">
          <BookOpen className="h-12 w-12 text-muted mx-auto mb-4" />
          <p className="text-lg font-semibold text-text mb-2">No entries yet</p>
          <p className="text-muted mb-6">Your journal is waiting for your first words.</p>
          <Button asChild><Link href={ROUTES.JOURNAL_NEW}>Write your first entry</Link></Button>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((entry, i) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={ROUTES.JOURNAL_ENTRY(entry.id)}>
                <Card className="hover:shadow-card-hover transition-all duration-200 cursor-pointer group">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {entry.mood && (
                            <span className="text-base" aria-label={`Mood: ${entry.mood}`}>
                              {MOOD_EMOJIS[entry.mood as keyof typeof MOOD_EMOJIS]}
                            </span>
                          )}
                          <h3 className="font-semibold text-text group-hover:text-primary transition-colors truncate">
                            {entry.title}
                          </h3>
                        </div>
                        <p className="text-sm text-muted leading-relaxed line-clamp-2">
                          {truncate(entry.excerpt || entry.content, 150)}
                        </p>
                        {entry.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {entry.tags.slice(0, 3).map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs capitalize">{tag}</Badge>
                            ))}
                            {entry.tags.length > 3 && (
                              <Badge variant="outline" className="text-xs">+{entry.tags.length - 3}</Badge>
                            )}
                          </div>
                        )}
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-xs text-muted whitespace-nowrap">{smartDate(entry.createdAt)}</p>
                        <p className="text-xs text-muted mt-1">{entry.wordCount} words</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
