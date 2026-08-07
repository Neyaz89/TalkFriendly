/**
 * Landing page footer.
 */

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";

const FOOTER_LINKS = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap"],
  Support: ["Help Center", "Contact", "Crisis Resources", "Community Guidelines"],
  Company: ["About", "Blog", "Careers", "Press"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "HIPAA Notice"],
};

export function LandingFooter() {
  return (
    <footer className="bg-white border-t border-border py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                <rect width="32" height="32" rx="8" fill="#8B6F47"/>
                <path d="M10 10h4v4h-4z" fill="#F5F1E8" opacity="0.9"/>
                <path d="M18 10h4v4h-4z" fill="#F5F1E8" opacity="0.9"/>
                <path d="M10 18c0-4 2-6 6-6s6 2 6 6" stroke="#F5F1E8" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <span className="font-bold text-xl text-text">TalkFriendly</span>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              Professional mental wellness support, powered by empathy.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-text mb-3">{category}</h3>
              <ul className="space-y-2" role="list">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted hover:text-text transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted flex items-center gap-1.5">
            Made with <Heart className="h-3.5 w-3.5 fill-accent-terracotta text-accent-terracotta" /> for your wellbeing · © 2025 TalkFriendly, Inc.
          </p>
          <p className="text-xs text-muted">
            United States (English)
          </p>
        </div>
      </div>
    </footer>
  );
}
