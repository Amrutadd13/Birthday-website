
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

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-pink-100 bg-white/90 backdrop-blur-xl shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Talesora Branding */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-rose-400 via-pink-500 to-violet-500 p-[2px] shadow-lg shadow-pink-200">
              <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center">
                <Heart className="w-5 h-5 text-pink-600 fill-pink-200" />
              </div>

              <div className="absolute -bottom-1 -right-1 bg-violet-500 rounded-full p-0.5 border-2 border-white">
                <Sparkles className="w-2.5 h-2.5 text-white" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-serif font-bold tracking-tight bg-gradient-to-r from-rose-500 via-pink-500 to-violet-600 bg-clip-text text-transparent">
                  Talesora
                </span>

                <span className="hidden sm:inline-block text-[9px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-pink-50 text-pink-700 border border-pink-200">
                  Made with love
                </span>
              </div>

              <p className="text-[11px] text-slate-600 font-medium tracking-wide">
                Stories for every special moment
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-700">

            <a
              href="#themes"
              className="hover:text-pink-600 transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-pink-500" />
              Themes & Fandoms
            </a>

            <a
              href="#demo"
              className="hover:text-violet-600 transition-colors"
            >
              Live Preview
            </a>

            <a
              href="#safety"
              className="hover:text-pink-600 transition-colors flex items-center gap-1.5"
            >
              <Shield className="w-4 h-4 text-violet-500" />
              Privacy
            </a>

            <a
              href="#how-it-works"
              className="hover:text-pink-600 transition-colors"
            >
              How It Works
            </a>
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">

            <button
              onClick={onOpenPledgeModal}
              className="text-xs font-semibold px-3 py-2 rounded-xl border border-violet-200 bg-violet-50 hover:bg-violet-100 text-violet-800 transition-all flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5 text-pink-600" />
              Privacy Pledge
            </button>

            <button
              onClick={onOpenCreateModal}
              className="px-5 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-rose-500 via-pink-500 to-violet-600 hover:from-rose-600 hover:to-violet-700 text-white shadow-lg shadow-pink-200 hover:shadow-pink-300 transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
            >
              <Gift className="w-4 h-4" />
              <span>Create Your Story</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-violet-700 hover:text-violet-900 bg-violet-50 border border-violet-200 transition-colors"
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
        <div className="md:hidden border-b border-pink-100 px-5 pt-3 pb-6 space-y-3 bg-white/95 backdrop-blur-xl shadow-lg">
          <div className="flex flex-col space-y-2 text-sm font-medium text-slate-700">

            <a
              href="#themes"
              onClick={closeMobileMenu}
              className="hover:text-pink-600 py-2 flex items-center gap-2"
            >
              ✨ Themes & Fandoms
            </a>

            <a
              href="#demo"
              onClick={closeMobileMenu}
              className="hover:text-violet-600 py-2 flex items-center gap-2"
            >
              🎮 Live Preview
            </a>

            <a
              href="#safety"
              onClick={closeMobileMenu}
              className="hover:text-pink-600 py-2 flex items-center gap-2"
            >
              🛡️ Privacy & Security
            </a>

            <a
              href="#how-it-works"
              onClick={closeMobileMenu}
              className="hover:text-pink-600 py-2 flex items-center gap-2"
            >
              🚀 How It Works
            </a>
          </div>

          <div className="pt-2 flex flex-col gap-2">

            <button
              onClick={() => {
                closeMobileMenu();
                onOpenCreateModal();
              }}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-rose-500 via-pink-500 to-violet-600 text-white font-bold text-sm shadow-lg shadow-pink-200 flex items-center justify-center gap-2"
            >
              <Gift className="w-4 h-4" />
              Create Your Story
            </button>

            <button
              onClick={() => {
                closeMobileMenu();
                onOpenPledgeModal();
              }}
              className="w-full py-2.5 px-4 rounded-xl border border-violet-200 bg-violet-50 text-violet-800 text-xs flex items-center justify-center gap-2"
            >
              <Lock className="w-3.5 h-3.5 text-pink-600" />
              Privacy Pledge
            </button>

          </div>
        </div>
      )}
    </nav>
  );
}
