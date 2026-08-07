"use client";

/**
 * Main dashboard view - Professional layout inspired by modern mental health apps
 */

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import type { DashboardData } from "@/types";
import { dashboardService } from "@/services/dashboard.service";
import { useAuth } from "@/contexts/AuthContext";
import { getGreeting } from "@/lib/utils";
import { ROUTES } from "@/constants";
import { 
  Calendar, BookOpen, Users, Headphones, 
  TrendingUp, Target, Sparkles, ArrowRight,
  MessageCircle, Heart, Activity, Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CardSkeleton } from "@/components/ui/skeleton";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export function DashboardView() {
  const { user } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedMood, setSelectedMood] = useState<number | null>(2); // Default "Okay"

  useEffect(() => {
    dashboardService
      .getDashboard()
      .then((d) => setData(d))
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="h-4 w-32 bg-gray-100 rounded-lg animate-pulse mb-2" />
          <div className="h-8 w-64 bg-gray-100 rounded-lg animate-pulse" />
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (!data) return null;

  const firstName = user?.name?.split(" ")[0] ?? "Maya";

  const moods = [
    { emoji: "😔", label: "Really low", value: 0 },
    { emoji: "😕", label: "Low", value: 1 },
    { emoji: "😐", label: "Okay", value: 2 },
    { emoji: "🙂", label: "Good", value: 3 },
    { emoji: "😊", label: "Great", value: 4 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FDFBF7] via-[#F9F6F0] to-[#F5F0E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-6"
        >
          {/* Welcome Header */}
          <motion.div variants={item} className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#6B6052] text-sm mb-1">
                <Sparkles className="w-4 h-4 text-[#E4BC6F]" />
                <span>Your AI Companion • Always here</span>
              </div>
              <h1 className="text-3xl font-bold text-[#2A2419]">
                {getGreeting()}, {firstName}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" asChild>
                <Link href={ROUTES.JOURNAL}>
                  <BookOpen className="w-4 h-4 mr-2" />
                  Open Journal
                </Link>
              </Button>
              <Button size="sm" className="bg-gradient-to-r from-[#B8936E] to-[#9D7851]" asChild>
                <Link href={ROUTES.LISTENERS}>
                  <Headphones className="w-4 h-4 mr-2" />
                  Find a Listener
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Daily Check-in Card */}
              <motion.div variants={item}>
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-[#B8936E]/10 overflow-hidden">
                  <div className="bg-gradient-to-br from-[#F9F6F0] to-white px-6 py-4 border-b border-[#B8936E]/10">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-bold text-[#2A2419]">How are you feeling today?</h2>
                        <p className="text-sm text-[#6B6052] mt-0.5">Daily check-in</p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[#6B6052]">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        <span>Active</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="grid grid-cols-5 gap-3 mb-6">
                      {moods.map((mood) => (
                        <button
                          key={mood.value}
                          onClick={() => setSelectedMood(mood.value)}
                          className={`
                            group relative aspect-square rounded-2xl flex flex-col items-center justify-center gap-2 
                            transition-all duration-200
                            ${selectedMood === mood.value
                              ? 'bg-gradient-to-br from-[#B8936E]/10 to-[#E4BC6F]/10 border-2 border-[#B8936E] ring-2 ring-[#B8936E]/20 ring-offset-2 shadow-lg'
                              : 'bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 hover:border-[#B8936E]/30 hover:shadow-md'
                            }
                          `}
                        >
                          <span className="text-3xl">{mood.emoji}</span>
                          <span className="text-[10px] font-medium text-[#2A2419] text-center leading-tight">{mood.label}</span>
                        </button>
                      ))}
                    </div>

                    {/* AI Response */}
                    {selectedMood !== null && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                      >
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-[#B8936E]/20 to-[#E4BC6F]/10 flex items-center justify-center">
                            <Sparkles className="w-5 h-5 text-[#B8936E]" />
                          </div>
                          <div className="flex-1 bg-gradient-to-br from-[#FAF7F0] to-white rounded-2xl rounded-tl-sm p-4 border border-[#B8936E]/10">
                            <p className="text-sm text-[#2A2419] leading-relaxed">
                              Hey {firstName}! I'm really glad you're here. How's your day been so far?
                            </p>
                            <span className="text-xs text-[#8F8275] mt-2 block">4:30 PM</span>
                          </div>
                        </div>

                        <div className="flex gap-3 justify-end">
                          <div className="max-w-md bg-gradient-to-br from-[#B8936E] to-[#9D7851] text-white rounded-2xl rounded-tr-sm p-4 shadow-md">
                            <p className="text-sm leading-relaxed">
                              Honestly, a bit rough. Work has been overwhelming and I've felt quite isolated.
                            </p>
                            <span className="text-xs text-white/80 mt-2 block text-right">4:21 PM</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-2">
                          {['Tell me more', 'I feel unheard at work', 'Help me journal this', 'Connect me with a listener'].map((suggestion) => (
                            <button
                              key={suggestion}
                              className="px-4 py-2 bg-white hover:bg-[#F9F6F0] border border-[#B8936E]/20 hover:border-[#B8936E]/40 rounded-full text-sm text-[#2A2419] transition-all"
                            >
                              {suggestion}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Stats Grid */}
              <motion.div variants={item} className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 border border-[#B8936E]/10 shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-[#2A2419]">Energy Level</h3>
                    <Activity className="w-5 h-5 text-[#E4BC6F]" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-end gap-1">
                      <span className="text-3xl font-bold text-[#2A2419]">75</span>
                      <span className="text-[#6B6052] mb-1">/ 100</span>
                    </div>
                    <div className="h-2 bg-[#EDE6DB] rounded-full overflow-hidden">
                      <div className="h-full w-[75%] bg-gradient-to-r from-[#E4BC6F] to-[#D4896B] rounded-full" />
                    </div>
                    <p className="text-xs text-[#6B6052]">Above your weekly average</p>
                  </div>
                </div>

                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 border border-[#B8936E]/10 shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-[#2A2419]">Sleep Quality</h3>
                    <Heart className="w-5 h-5 text-[#A8B5A0]" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-end gap-1">
                      <span className="text-3xl font-bold text-[#2A2419]">8.2</span>
                      <span className="text-[#6B6052] mb-1">hours</span>
                    </div>
                    <div className="h-2 bg-[#EDE6DB] rounded-full overflow-hidden">
                      <div className="h-full w-[82%] bg-gradient-to-r from-[#A8B5A0] to-[#7EB4B3] rounded-full" />
                    </div>
                    <p className="text-xs text-[#6B6052]">Excellent quality</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Streak Card */}
              <motion.div variants={item}>
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-[#B8936E]/10 shadow-md">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#E4BC6F]/20 to-[#D4896B]/10 flex items-center justify-center">
                      <span className="text-4xl">🔥</span>
                    </div>
                    <div>
                      <h3 className="text-sm text-[#6B6052] mb-1">Your streak</h3>
                      <p className="text-4xl font-bold text-[#2A2419] mb-1">7</p>
                      <p className="text-sm text-[#6B6052]">days checking in</p>
                    </div>
                    <div className="flex gap-1 justify-center">
                      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                        <div
                          key={i}
                          className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium
                            ${i < 7 ? 'bg-[#A8B5A0] text-white' : 'bg-gray-100 text-[#8F8275]'}`}
                        >
                          {day}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Upcoming Events */}
              <motion.div variants={item}>
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-[#B8936E]/10 shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-[#2A2419]">Upcoming</h3>
                    <Link href={ROUTES.EVENTS} className="text-sm text-[#B8936E] hover:text-[#9D7851]">
                      View all
                    </Link>
                  </div>
                  <div className="space-y-3">
                    {[
                      { name: 'Work Stress Cl...', time: 'Today, 6:00 PM', icon: Users, color: 'bg-orange-50 text-orange-600' },
                      { name: 'Gratitude Mor...', time: 'Tomorrow, 8:00 AM', icon: Heart, color: 'bg-green-50 text-green-600' },
                      { name: 'Anxiety Suppo...', time: 'Thu, 7:00 PM', icon: MessageCircle, color: 'bg-blue-50 text-blue-600' },
                    ].map((event, i) => (
                      <button
                        key={i}
                        className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#F9F6F0] transition-all group"
                      >
                        <div className={`w-10 h-10 rounded-xl ${event.color} flex items-center justify-center`}>
                          <event.icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1 text-left">
                          <p className="text-sm font-semibold text-[#2A2419] group-hover:text-[#B8936E]">{event.name}</p>
                          <p className="text-xs text-[#6B6052]">{event.time}</p>
                        </div>
                        <Button size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100">
                          Join
                        </Button>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Suggested Listener */}
              <motion.div variants={item}>
                <div className="bg-gradient-to-br from-[#B8936E]/5 to-[#E4BC6F]/5 rounded-2xl p-6 border border-[#B8936E]/20 shadow-md">
                  <h3 className="text-sm font-semibold text-[#2A2419] mb-1">SUGGESTED LISTENER</h3>
                  <div className="mt-4 flex items-start gap-3">
                    <img alt="Avatar"
                      src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
                      alt="Sarah K."
                      className="w-12 h-12 rounded-full border-2 border-white shadow-md"
                    />
                    <div className="flex-1">
                      <p className="font-bold text-[#2A2419]">Sarah K.</p>
                      <p className="text-xs text-[#6B6052] mt-0.5">Anxiety & Work Stress</p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-[#6B6052]">
                        <span className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          4.9
                        </span>
                        <span>129 sessions</span>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full mt-4 bg-gradient-to-r from-[#B8936E] to-[#9D7851]" asChild>
                    <Link href={ROUTES.LISTENERS}>Schedule a call</Link>
                  </Button>
                </div>
              </motion.div>

              {/* Today's Affirmation */}
              <motion.div variants={item}>
                <div className="bg-gradient-to-br from-[#FAF7F0] to-white rounded-2xl p-6 border border-[#B8936E]/10 shadow-md">
                  <h3 className="text-sm font-semibold text-[#2A2419] mb-3">Today's affirmation</h3>
                  <p className="text-[#2A2419] font-medium italic leading-relaxed mb-4">
                    "I am allowed to rest. I am enough exactly as I am."
                  </p>
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link href={ROUTES.AFFIRMATIONS}>View all</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
