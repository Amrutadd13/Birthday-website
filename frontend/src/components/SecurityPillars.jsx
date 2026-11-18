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
    <section
      id="safety"
      className="py-16 md:py-20 relative bg-gradient-to-b from-[#FBF7FF] to-[#F8F1FF] border-y border-violet-100"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-50 border border-pink-200 text-pink-700 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Privacy Matters</span>
          </div>

          <h2 className="text-3xl font-serif font-bold text-[#49364F]">
            Your Privacy Comes First. Always.
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm">
            Share personal moments with thoughtful privacy controls and a more secure experience.
          </p>
        </div>

        {/* Security Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {SECURITY_FEATURES.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || Lock;

            return (
              <div
                key={idx}
                className="bg-white/90 p-5 rounded-2xl border border-violet-100 shadow-sm hover:shadow-lg hover:shadow-pink-100/70 hover:border-pink-200 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-pink-50 text-pink-600">
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-100">
                      {item.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#49364F] mb-1">
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-violet-100 text-[11px] font-semibold text-pink-700">
                  ✨ {item.highlight}
                </div>
              </div>
            );
          })}
        </div>

        {/* Privacy Pledge Link */}
        <div className="text-center">
          <button
            onClick={onOpenPledgeModal}
            className="inline-flex items-center gap-1.5 text-xs text-violet-700 hover:text-pink-600 font-semibold underline underline-offset-4 transition-colors"
          >
            <FileCheck className="w-3.5 h-3.5" />
            <span>Read our complete Privacy Pledge →</span>
          </button>
        </div>

      </div>
    </section>
  );
}
