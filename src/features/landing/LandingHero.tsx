"use client";

/**
 * Premium Hero Section - Perfect size with integrated check-in
 */

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Users, Brain, Heart, TrendingUp, Shield, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants";

const FEATURES = [
  { icon: Brain, label: "AI Insights" },
  { icon: Users, label: "Pro Listeners" },
  { icon: Heart, label: "Daily Tracking" },
  { icon: TrendingUp, label: "Analytics" },
];

const MOODS = [
  { emoji: "😔", label: "Struggling" },
  { emoji: "😕", label: "Low" },
  { emoji: "😐", label: "Okay" },
  { emoji: "🙂", label: "Good", active: true },
  { emoji: "😊", label: "Great" },
];

export function LandingHero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center bg-gradient-to-b from-white via-[#FDFBF7] to-[#F9F6F0] overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#B8936E08_1px,transparent_1px),linear-gradient(to_bottom,#B8936E08_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-[#B8936E]/8 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-tl from-[#A8B5A0]/8 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-[1fr_380px] gap-12 items-center">
          {/* Left: Main Content */}
          <div className="space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link 
                href="#features" 
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full border border-[#B8936E]/20 hover:border-[#B8936E]/40 transition-all text-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#E4BC6F]" />
                <span className="font-medium text-[#2A2419]">Trusted by 50,000+ users</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#6B6052]" />
              </Link>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-6"
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#2A2419] tracking-tight leading-[1.1]">
                Your complete
                <br />
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-[#B8936E] via-[#C8A881] to-[#9D7851] bg-clip-text text-transparent">
                    mental wellness
                  </span>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-[#E4BC6F]/20 via-[#E4BC6F]/30 to-[#E4BC6F]/20 origin-left rounded-full"
                  />
                </span>
                <br />
                companion
              </h1>

              <p className="text-lg sm:text-xl text-[#6B6052] max-w-2xl leading-relaxed">
                Track your emotions, journal your thoughts, connect with certified professionals, 
                and join a supportive community—all powered by AI.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button 
                size="lg"
                className="group h-12 px-6 bg-gradient-to-r from-[#B8936E] to-[#9D7851] hover:from-[#9D7851] hover:to-[#7D5F3F] text-white shadow-lg hover:shadow-xl transition-all"
                asChild
              >
                <Link href={ROUTES.REGISTER}>
                  Start Free Today
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              
              <Button 
                variant="outline"
                size="lg"
                className="h-12 px-6 border-2 border-[#B8936E]/30 hover:border-[#B8936E] hover:bg-[#B8936E]/5 text-[#2A2419] transition-all"
                asChild
              >
                <Link href="#features">
                  Watch Demo
                </Link>
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-6 text-sm text-[#6B6052] pt-2"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#A8B5A0]" />
                <span>No credit card</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#A8B5A0]" />
                <span>HIPAA compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#E4BC6F]" />
                <span>Free forever</span>
              </div>
            </motion.div>

            {/* Feature Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3 pt-4"
            >
              {FEATURES.map((feature, i) => (
                <div
                  key={i}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-[#B8936E]/10 hover:border-[#B8936E]/30 transition-all"
                >
                  <feature.icon className="w-4 h-4 text-[#B8936E]" />
                  <span className="text-sm font-medium text-[#2A2419]">{feature.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Daily Check-in Card - Professional Integration */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-br from-[#E4BC6F]/20 via-[#A8B5A0]/10 to-transparent rounded-3xl blur-2xl opacity-60" />
            
            {/* Main Card */}
            <div className="relative bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-[#B8936E]/20 overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-br from-[#F9F6F0] to-white px-6 py-5 border-b border-[#B8936E]/10">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2 text-[#6B6052] text-xs">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="font-medium">Daily Check-in</span>
                  </div>
                  <span className="text-xs text-[#6B6052]">2 min</span>
                </div>
                <h3 className="text-xl font-bold text-[#2A2419]">How are you feeling?</h3>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Mood Grid */}
                <div className="grid grid-cols-5 gap-2">
                  {MOODS.map((mood, i) => (
                    <motion.button
                      key={i}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`
                        aspect-square rounded-xl flex flex-col items-center justify-center gap-1 
                        border-2 transition-all
                        ${mood.active 
                          ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-300 ring-2 ring-green-200 ring-offset-2 shadow-lg' 
                          : 'bg-gradient-to-br from-gray-50 to-white border-gray-200 hover:border-[#B8936E]/30 hover:shadow-md'
                        }
                      `}
                    >
                      <span className="text-2xl">{mood.emoji}</span>
                      <span className="text-[9px] font-medium text-[#2A2419]">{mood.label}</span>
                    </motion.button>
                  ))}
                </div>

                {/* Quick Stats */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-br from-[#FAF7F0] to-white border border-[#B8936E]/10">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#E4BC6F]/20 to-[#E4BC6F]/5 flex items-center justify-center">
                        <span className="text-lg">🔥</span>
                      </div>
                      <div>
                        <p className="text-xs text-[#6B6052]">Current Streak</p>
                        <p className="text-sm font-bold text-[#2A2419]">14 days</p>
                      </div>
                    </div>
                    <TrendingUp className="w-5 h-5 text-[#E4BC6F]" />
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-br from-[#FAF7F0] to-white border border-[#B8936E]/10">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#A8B5A0]/20 to-[#A8B5A0]/5 flex items-center justify-center">
                        <span className="text-lg">📈</span>
                      </div>
                      <div>
                        <p className="text-xs text-[#6B6052]">This Week</p>
                        <p className="text-sm font-bold text-[#A8B5A0]">+18% Better</p>
                      </div>
                    </div>
                    <div className="text-xs font-medium text-[#A8B5A0] bg-[#A8B5A0]/10 px-2 py-1 rounded-full">
                      Great!
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <Button 
                  className="w-full bg-gradient-to-r from-[#B8936E] to-[#9D7851] hover:from-[#9D7851] hover:to-[#7D5F3F] text-white shadow-md hover:shadow-lg transition-all"
                  asChild
                >
                  <Link href={ROUTES.REGISTER}>
                    Complete Check-in
                  </Link>
                </Button>

                {/* Bottom note */}
                <p className="text-center text-xs text-[#8F8275]">
                  Takes less than 2 minutes • Track your progress
                </p>
              </div>
            </div>

            {/* Floating decorative element */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg border border-[#B8936E]/20 px-3 py-2 flex items-center gap-2"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-gradient-to-br from-primary-100 to-primary-200 overflow-hidden">
                    <img alt="Feature illustration"
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i}`}
                      alt=""
                      className="w-full h-full"
                    />
                  </div>
                ))}
              </div>
              <span className="text-xs font-medium text-[#2A2419]">2.1K online</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F9F6F0] to-transparent pointer-events-none" />
    </section>
  );
}
