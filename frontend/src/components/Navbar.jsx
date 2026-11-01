
import React, { useState } from 'react';
import {
  Shield,
  Lock,
  Gift,
  Sparkles,
  Menu,
  X,
  Heart
} from 'lucide-react';

export default function Navbar({ onOpenCreateModal, onOpenPledgeModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-pink-400/15 bg-[#100817]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* HeartScript Branding */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-rose-400 via-pink-500 to-violet-500 p-[2px] shadow-lg shadow-pink-500/20">
              <div className="w-full h-full bg-[#160d20] rounded-2xl flex items-center justify-center">
                <Heart className="w-5 h-5 text-pink-400 fill-pink-500/20" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-violet-500 rounded-full p-0.5 border-2 border-[#100817]">
                <Sparkles className="w-2.5 h-2.5 text-white" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-serif font-bold tracking-tight bg-gradient-to-r from-rose-300 via-pink-200 to-violet-300 bg-clip-text text-transparent">
                  HeartScript
                </span>
                <span className="hidden sm:inline-block text-[9px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-300 border border-pink-400/20">
                  Made with love
                </span>
              </div>
              <p className="text-[11px] text-purple-200/65 font-medium tracking-wide">
                Stories for every special moment
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-pink-100/80">
            <a href="#themes" className="hover:text-pink-300 transition-colors flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-pink-400" />
              Themes & Fandoms
            </a>

            <a href="#demo" className="hover:text-purple-300 transition-colors">
              Live Preview
            </a>

            <a href="#safety" className="hover:text-pink-300 transition-colors flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-purple-400" />
              Privacy
            </a>

            <a href="#how-it-works" className="hover:text-pink-300 transition-colors">
              How It Works
            </a>
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onOpenPledgeModal}
              className="text-xs font-semibold px-3 py-2 rounded-xl border border-purple-400/20 bg-purple-950/30 hover:bg-purple-900/40 text-purple-200 hover:text-white transition-all flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5 text-pink-400" />
              Privacy Pledge
            </button>

            <button
              onClick={onOpenCreateModal}
              className="px-5 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-rose-500 via-pink-500 to-violet-600 hover:from-rose-600 hover:to-violet-700 text-white shadow-lg shadow-pink-500/20 hover:shadow-pink-500/40 transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
            >
              <Gift className="w-4 h-4" />
              <span>Create Your Story</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-pink-200 hover:text-white bg-purple-950/40 border border-purple-400/20"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen
                ? <X className="w-5 h-5" />
                : <Menu className="w-5 h-5" />
              }
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-pink-400/15 px-5 pt-3 pb-6 space-y-3 bg-[#160d20]/95 backdrop-blur-xl">
          <div className="flex flex-col space-y-2 text-sm font-medium text-pink-100/90">

            <a
              href="#themes"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-pink-300 py-2 flex items-center gap-2"
            >
              ✨ Themes & Fandoms
            </a>

            <a
              href="#demo"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-purple-300 py-2 flex items-center gap-2"
            >
              🎮 Live Preview
            </a>

            <a
              href="#safety"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-pink-300 py-2 flex items-center gap-2"
            >
              🛡️ Privacy & Security
            </a>

            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-pink-300 py-2 flex items-center gap-2"
            >
              🚀 How It Works
            </a>
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCreateModal();
              }}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-rose-500 via-pink-500 to-violet-600 text-white font-bold text-sm shadow-lg shadow-pink-500/20 flex items-center justify-center gap-2"
            >
              <Gift className="w-4 h-4" />
              Create Your Story
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPledgeModal();
              }}
              className="w-full py-2.5 px-4 rounded-xl border border-purple-400/20 bg-purple-950/30 text-purple-200 text-xs flex items-center justify-center gap-2"
            >
              <Lock className="w-3.5 h-3.5 text-pink-400" />
              Privacy Pledge
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
