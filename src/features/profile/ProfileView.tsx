"use client";

/**
 * User profile view — mood timeline, achievements, goals, and stats.
 */

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Settings, Edit3, BookOpen, Headphones, Flame, Target, Award } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { profileService } from "@/services/profile.service";
import type { UserProfile } from "@/types";
import { ROUTES } from "@/constants";
import { formatDate } from "@/lib/utils";
import { CardSkeleton } from "@/components/ui/skeleton";

export function ProfileView() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    profileService.getProfile().then((data) => {
      setProfile(data);
      setIsLoading(false);
    });
  }, []);

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <CardSkeleton className="h-48" />
        <div className="grid grid-cols-2 gap-4">
          <CardSkeleton className="h-28" />
          <CardSkeleton className="h-28" />
        </div>
        <CardSkeleton />
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Profile header card */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex gap-4 items-start">
              <Avatar src={profile.avatar} name={profile.name} size="xl" />
              <div>
                <h1 className="text-xl font-bold text-text">{profile.name}</h1>
                <p className="text-sm text-muted mt-0.5">{profile.email}</p>
                {profile.bio && (
                  <p className="text-sm text-text mt-2 leading-relaxed max-w-sm">{profile.bio}</p>
                )}
                {profile.location && (
                  <p className="text-xs text-muted mt-1">📍 {profile.location}</p>
                )}
                <p className="text-xs text-muted mt-1">
                  Member since {formatDate(profile.joinedAt, "MMMM yyyy")}
                </p>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <Button variant="outline" size="sm" className="gap-2" asChild>
                <Link href={ROUTES.SETTINGS}><Settings className="h-4 w-4" />Settings</Link>
              </Button>
              <Button variant="ghost" size="icon-sm" aria-label="Edit profile">
                <Edit3 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Interests */}
          {profile.interests.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
              {profile.interests.map((interest) => (
                <Badge key={interest} variant="secondary" className="capitalize">{interest}</Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { icon: Flame, label: "Day Streak", value: profile.streak.toString(), color: "text-orange-500 bg-orange-50" },
          { icon: BookOpen, label: "Journal Entries", value: profile.totalJournalEntries.toString(), color: "text-blue-500 bg-blue-50" },
          { icon: Headphones, label: "Listening Hours", value: profile.totalListeningHours.toString(), color: "text-green-500 bg-green-50" },
          { icon: Award, label: "Achievements", value: profile.achievements.length.toString(), color: "text-purple-500 bg-purple-50" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-4 text-center">
                <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mx-auto mb-2`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-2xl font-bold text-text">{stat.value}</p>
                <p className="text-xs text-muted">{stat.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Goals */}
      <Card className="mb-6">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />Goals
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {profile.goals.map((goal) => (
            <div key={goal.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <p className={`text-sm font-medium ${goal.isCompleted ? "line-through text-muted" : "text-text"}`}>
                  {goal.title}
                </p>
                <span className="text-xs font-semibold text-primary">{goal.progress}%</span>
              </div>
              {goal.description && (
                <p className="text-xs text-muted">{goal.description}</p>
              )}
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${goal.progress}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`h-full rounded-full ${goal.isCompleted ? "bg-green-400" : "bg-primary-500"}`}
                />
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant="secondary"
                  className={`text-xs capitalize ${goal.isCompleted ? "bg-green-50 text-green-700" : ""}`}
                >
                  {goal.isCompleted ? "✓ Complete" : goal.category}
                </Badge>
                {goal.targetDate && (
                  <span className="text-xs text-muted">Due {formatDate(goal.targetDate, "MMM d")}</span>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Award className="h-4 w-4 text-primary" />Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {profile.achievements.map((ach, i) => (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="flex flex-col items-center text-center p-4 rounded-xl bg-gray-50 border border-border hover:bg-primary-50 hover:border-primary/30 transition-colors"
              >
                <span className="text-3xl mb-2">{ach.icon}</span>
                <p className="text-xs font-semibold text-text">{ach.title}</p>
                <p className="text-xs text-muted mt-0.5">{ach.description}</p>
                <p className="text-xs text-muted mt-1">{formatDate(ach.earnedAt, "MMM d, yyyy")}</p>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
