import React from 'react';
import { X, ShieldCheck, Lock, Flame, EyeOff, CheckCircle2 } from 'lucide-react';

export default function SafetyPledgeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#09040e]/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-3xl glass-dreamy border border-purple-500/30 bg-[#12081e] shadow-2xl overflow-hidden my-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-purple-500/20 p-5 bg-[#170a27]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-2xl bg-pink-500/15 text-pink-300">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-white">Our Privacy & Safety Pledge</h3>
              <p className="text-[11px] text-pink-300/80 font-mono">100% Zero-Misuse Guarantee</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-purple-300 hover:text-white hover:bg-purple-900/40"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-4 text-xs text-purple-200/90 leading-relaxed">
          
          <div className="p-3 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-200 text-xs">
            ✨ Birthdays are personal. Your uploaded memories are never public, never monetized, and never trained on by AI.
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-white font-bold">
              <Lock className="w-3.5 h-3.5 text-pink-400" />
              <span>1. Secret Passcode Encryption</span>
            </div>
            <p className="text-purple-300/80 pl-5">
              Only people with your custom 4-digit PIN can decrypt and view the page. No one can stumble upon it.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-white font-bold">
              <Flame className="w-3.5 h-3.5 text-rose-400" />
              <span>2. Guaranteed Auto-Destruct</span>
            </div>
            <p className="text-purple-300/80 pl-5">
              Choose 24h, 7 days, or 30 days. When the timer expires, all photos and videos are permanently scrubbed from our servers.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-white font-bold">
              <EyeOff className="w-3.5 h-3.5 text-purple-400" />
              <span>3. Complete Search Engine Immunity</span>
            </div>
            <p className="text-purple-300/80 pl-5">
              Every link enforces <code className="text-pink-300 bg-purple-950 px-1 py-0.5 rounded font-mono">noindex</code> headers. Google and bots are blocked from discovering or archiving your links.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-white font-bold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>4. Zero AI Training & Zero Data Selling</span>
            </div>
            <p className="text-purple-300/80 pl-5">
              We never use your videos, voice notes, or photos to train machine learning models.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="border-t border-purple-500/20 p-4 bg-[#170a27] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-xs"
          >
            I Agree & Understand
          </button>
        </div>

      </div>
    </div>
  );
}
