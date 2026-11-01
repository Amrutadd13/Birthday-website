import React from 'react';
import { Lock, Flame, EyeOff, UserCheck, ShieldCheck, FileCheck } from 'lucide-react';
import { SECURITY_FEATURES } from '../data/themesData';

export default function SecurityPillars({ onOpenPledgeModal }) {
  const iconMap = {
    Lock: Lock,
    Flame: Flame,
    EyeOff: EyeOff,
    UserCheck: UserCheck
  };

  return (
    <section id="safety" className="py-16 md:py-20 relative bg-[#12081f]/40 border-y border-purple-500/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Punchy, Short Header */}
        <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-400/25 text-pink-300 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Zero Misuse Guarantee</span>
          </div>
          <h2 className="text-3xl font-serif font-bold text-white">
            Your Privacy Comes First. Always.
          </h2>
          <p className="text-purple-200/80 text-xs sm:text-sm">
            Share personal moments without ever worrying about leaks, downloads, or prying eyes.
          </p>
        </div>

        {/* 4 Clean Micro-Cards (No long paragraphs!) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {SECURITY_FEATURES.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || Lock;

            return (
              <div 
                key={idx}
                className="glass-dreamy p-5 rounded-2xl border border-purple-500/20 hover:border-pink-500/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-pink-500/15 text-pink-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-950/80 text-purple-200 border border-purple-500/30">
                      {item.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-purple-200/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-purple-500/20 text-[11px] font-semibold text-pink-300">
                  ✨ {item.highlight}
                </div>
              </div>
            );
          })}
        </div>

        {/* Simple Pledge Link */}
        <div className="text-center">
          <button
            onClick={onOpenPledgeModal}
            className="inline-flex items-center gap-1.5 text-xs text-purple-300 hover:text-pink-300 font-semibold underline underline-offset-4 transition-colors"
          >
            <FileCheck className="w-3.5 h-3.5" />
            <span>Read our complete 100% Zero-Misuse Privacy Pledge →</span>
          </button>
        </div>

      </div>
    </section>
  );
}
