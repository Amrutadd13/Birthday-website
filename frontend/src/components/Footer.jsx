
import React from 'react';
import { Heart } from 'lucide-react';

export default function Footer({ onOpenPledgeModal, onOpenCreateModal }) {
  return (
    <footer className="bg-[#0b0513] border-t border-purple-500/20 pt-12 pb-8 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-purple-500/15">

          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-xl font-serif font-bold bg-gradient-to-r from-pink-300 via-rose-200 to-purple-200 bg-clip-text text-transparent">
                HeartScript
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-pink-500/15 text-pink-300 border border-pink-500/30">
                Made with love ✨
              </span>
            </div>

            <p className="text-xs text-purple-300/70 max-w-sm">
              Turn your feelings into unforgettable stories with photos,
              personal messages and surprise moments.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-purple-200/80 font-medium">
            <a href="#themes" className="hover:text-pink-300 transition-colors">
              Explore Themes
            </a>

            <a href="#demo" className="hover:text-pink-300 transition-colors">
              Live Demo
            </a>

            <a href="#safety" className="hover:text-pink-300 transition-colors">
              Privacy
            </a>

            <button
              onClick={onOpenPledgeModal}
              className="hover:text-pink-300 transition-colors"
            >
              Safety Pledge
            </button>

            <button
              onClick={onOpenCreateModal}
              className="text-pink-400 hover:text-pink-300 font-bold underline underline-offset-4"
            >
              Create Your Story
            </button>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-purple-300/50">
          <p>
            © {new Date().getFullYear()} HeartScript. Every moment deserves a story.
          </p>

          <p className="flex items-center gap-1">
            Made with
            <Heart className="w-3.5 h-3.5 text-pink-400 fill-current" />
            for unforgettable smiles.
          </p>
        </div>

      </div>
    </footer>
  );
}
