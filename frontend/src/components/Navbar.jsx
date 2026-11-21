import React, { useState } from 'react';
import {
  Shield,
  Lock,
  Gift,
  Sparkles,
  Menu,
  X,
  Heart,
  Sun,
  Moon
} from 'lucide-react';

export default function Navbar({
  onOpenCreateModal,
  onOpenPledgeModal,
  themeMode = 'light',
  onToggleTheme
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDark = themeMode === 'dark';

  const themeButton = (
    <button
      type="button"
      onClick={onToggleTheme}
      disabled={!onToggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all disabled:cursor-not-allowed ${
        isDark
          ? 'border-violet-300/20 bg-violet-400/10 text-violet-100 hover:bg-violet-400/20'
          : 'border-violet-200 bg-white/80 text-[#59466D] shadow-sm hover:bg-violet-50'
      }`}
    >
      {isDark ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-violet-500" />}
      <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
    </button>
  );

  return (
    <nav className={`sticky top-0 z-40 w-full border-b backdrop-blur-xl transition-colors duration-300 ${
      isDark
        ? 'border-violet-300/15 bg-[#171321]/90'
        : 'border-pink-200/80 bg-white/85 shadow-sm shadow-violet-100/40'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Talesora Branding */}
          <a href="/" className="flex items-center gap-3" aria-label="Talesora home">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-rose-400 via-pink-500 to-violet-500 p-[2px] shadow-lg shadow-pink-500/20">
              <div className={`w-full h-full rounded-2xl flex items-center justify-center ${
                isDark ? 'bg-[#21182D]' : 'bg-white'
              }`}>
                <Heart className="w-5 h-5 text-pink-500 fill-pink-500/20" />
              </div>
              <div className={`absolute -bottom-1 -right-1 bg-violet-500 rounded-full p-0.5 border-2 ${
                isDark ? 'border-[#171321]' : 'border-white'
              }`}>
                <Sparkles className="w-2.5 h-2.5 text-white" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-serif font-bold tracking-tight bg-gradient-to-r from-rose-400 via-pink-500 to-violet-500 bg-clip-text text-transparent">
                  Talesora
                </span>
                <span className={`hidden sm:inline-block text-[9px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                  isDark
                    ? 'bg-pink-400/10 text-pink-200 border border-pink-300/20'
                    : 'bg-pink-50 text-pink-600 border border-pink-200'
                }`}>
                  Made with love
                </span>
              </div>
              <p className={`text-[11px] font-medium tracking-wide ${
                isDark ? 'text-violet-200/70' : 'text-[#82718F]'
              }`}>
                Stories for every special moment
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className={`hidden md:flex items-center gap-7 text-sm font-medium ${
            isDark ? 'text-violet-100/85' : 'text-[#5C4A6C]'
          }`}>
            <a href="#themes" className={`hover:text-pink-500 transition-colors flex items-center gap-1.5 ${isDark ? '' : ''}`}>
              <Sparkles className="w-4 h-4 text-pink-500" />
              Themes & Fandoms
            </a>
            <a href="#demo" className="hover:text-violet-500 transition-colors">
              Live Preview
            </a>
            <a href="#safety" className="hover:text-pink-500 transition-colors flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-violet-500" />
              Privacy
            </a>
            <a href="#how-it-works" className="hover:text-pink-500 transition-colors">
              How It Works
            </a>
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {themeButton}
            <button
              type="button"
              onClick={onOpenPledgeModal}
              className={`text-xs font-semibold px-3 py-2 rounded-xl border transition-all flex items-center gap-1.5 ${
                isDark
                  ? 'border-violet-300/20 bg-violet-950/30 hover:bg-violet-900/40 text-violet-200'
                  : 'border-violet-200 bg-white/80 hover:bg-violet-50 text-[#59466D]'
              }`}
            >
              <Lock className="w-3.5 h-3.5 text-pink-500" />
              Privacy Pledge
            </button>
            <button
              type="button"
              onClick={onOpenCreateModal}
              className="px-5 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-rose-500 via-pink-500 to-violet-600 hover:from-rose-600 hover:to-violet-700 text-white shadow-lg shadow-pink-500/20 hover:shadow-pink-500/40 transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
            >
              <Gift className="w-4 h-4" />
              <span>Create Your Story</span>
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <div className="hidden sm:block">{themeButton}</div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2.5 rounded-xl border transition-colors ${
                isDark
                  ? 'text-violet-100 bg-violet-950/40 border-violet-300/20 hover:bg-violet-900/40'
                  : 'text-[#59466D] bg-white border-violet-200 hover:bg-violet-50'
              }`}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className={`lg:hidden border-b px-5 pt-3 pb-6 space-y-3 backdrop-blur-xl ${
          isDark
            ? 'border-violet-300/15 bg-[#21182D]/95'
            : 'border-pink-200 bg-white/95'
        }`}>
          <div className={`flex flex-col space-y-2 text-sm font-medium ${
            isDark ? 'text-violet-100/90' : 'text-[#5C4A6C]'
          }`}>
            <a href="#themes" onClick={() => setMobileMenuOpen(false)} className="hover:text-pink-500 py-2 flex items-center gap-2">
              ✨ Themes & Fandoms
            </a>
            <a href="#demo" onClick={() => setMobileMenuOpen(false)} className="hover:text-violet-500 py-2 flex items-center gap-2">
              🎮 Live Preview
            </a>
            <a href="#safety" onClick={() => setMobileMenuOpen(false)} className="hover:text-pink-500 py-2 flex items-center gap-2">
              🛡️ Privacy & Security
            </a>
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="hover:text-pink-500 py-2 flex items-center gap-2">
              🚀 How It Works
            </a>
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <div className="sm:hidden flex justify-center">{themeButton}</div>
            <button
              type="button"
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
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPledgeModal();
              }}
              className={`w-full py-2.5 px-4 rounded-xl border text-xs flex items-center justify-center gap-2 ${
                isDark
                  ? 'border-violet-300/20 bg-violet-950/30 text-violet-200'
                  : 'border-violet-200 bg-white text-[#59466D]'
              }`}
            >
              <Lock className="w-3.5 h-3.5 text-pink-500" />
              Privacy Pledge
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
