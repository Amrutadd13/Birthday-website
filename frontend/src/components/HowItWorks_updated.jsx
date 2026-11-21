import React from 'react';
import { Palette, UploadCloud, ShieldCheck, Send, ArrowRight } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/themesData';

export default function HowItWorks({ onOpenCreateModal }) {
  const iconMap = {
    Palette: Palette,
    UploadCloud: UploadCloud,
    ShieldCheck: ShieldCheck,
    Send: Send
  };

  return (
    <section id="how-it-works" className="py-16 md:py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Short Header */}
        <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100 border border-pink-200 text-pink-700 text-xs font-semibold">
            <span>Takes Under 2 Minutes</span>
          </div>
          <h2 className="text-3xl font-serif font-bold text-[#443653]">
            How It Works
          </h2>
          <p className="text-[#786987] text-xs sm:text-sm">
            Simple, stress-free, and emotional. No technical skills required.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {HOW_IT_WORKS_STEPS.map((step, idx) => {
            const IconComponent = iconMap[step.icon] || Palette;

            return (
              <div
                key={idx}
                className="rounded-2xl p-5 border border-[#E9DDF3] bg-white/85 shadow-[0_8px_28px_rgba(113,78,143,0.07)] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(113,78,143,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-serif font-bold text-[#C7A9D9]">
                      {step.step}
                    </span>
                    <div className="p-2 rounded-xl bg-pink-100 text-pink-600">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#443653] mb-1.5">
                    {step.title}
                  </h3>

                  <p className="text-xs text-[#786987] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-[#F0E7F5] text-[10px] text-[#A16BAF] font-mono">
                  Step {idx + 1} of 4
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick CTA */}
        <div className="text-center">
          <button
            onClick={onOpenCreateModal}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 font-bold text-white shadow-lg shadow-pink-500/20 text-xs sm:text-sm transition-all duration-300 hover:-translate-y-0.5"
          >
            <span>Start Creating Birthday Wish</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
