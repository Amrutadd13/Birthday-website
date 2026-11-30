import React from 'react';
import { X, ShieldCheck, Lock, Flame, EyeOff, CheckCircle2 } from 'lucide-react';

export default function SafetyPledgeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#443653]/35 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-3xl border border-[#E8D9F2] bg-white shadow-[0_24px_80px_rgba(68,54,83,0.22)] overflow-hidden my-6">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F0E7F5] p-5 bg-gradient-to-r from-[#FFF5FA] to-[#F7F1FF]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-2xl bg-pink-100 text-pink-700">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-[#443653]">Our Privacy & Safety Pledge</h3>
              <p className="text-[11px] text-[#80518F] font-mono">Your memories deserve care ✨</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close privacy and safety pledge"
            className="p-1.5 rounded-xl text-[#665675] hover:text-[#443653] hover:bg-[#F2EAF7] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-4 text-xs text-[#5C4A6C] leading-relaxed">

          <div className="p-3 rounded-xl bg-[#FFF1F7] border border-[#F6D8E7] text-[#75445F] text-xs font-medium">
            ✨ Birthdays are personal. Your uploaded memories should be handled with privacy and care.
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[#443653] font-bold">
              <Lock className="w-3.5 h-3.5 text-pink-700" />
              <span>1. Secret Passcode Protection</span>
            </div>
            <p className="text-[#5C4A6C] pl-5">
              Your custom 4-digit PIN helps protect access to the private page. Keep it secret and share it only with the intended recipient.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[#443653] font-bold">
              <Flame className="w-3.5 h-3.5 text-rose-600" />
              <span>2. Automatic Expiry</span>
            </div>
            <p className="text-[#5C4A6C] pl-5">
              Choose an expiry option such as 24 hours, 7 days, or 30 days. Content handling after expiry depends on the application's configured deletion process.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[#443653] font-bold">
              <EyeOff className="w-3.5 h-3.5 text-purple-700" />
              <span>3. Search Engine Privacy</span>
            </div>
            <p className="text-[#5C4A6C] pl-5">
              The site can use noindex settings to discourage search engines from indexing private pages. This is not a substitute for access controls or a guarantee that a link cannot be shared.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[#443653] font-bold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
              <span>4. Responsible Data Use</span>
            </div>
            <p className="text-[#5C4A6C] pl-5">
              Your photos, videos, and voice notes should only be handled for the features described by Talesora. Review the storage and service-provider policies before making specific data-use promises.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="border-t border-[#F0E7F5] p-4 bg-[#FCF9FE] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold text-xs shadow-md shadow-pink-500/15 transition-all"
          >
            I Agree & Understand
          </button>
        </div>

      </div>
    </div>
  );
}
