import React from 'react';
import { Heart } from 'lucide-react';

export default function Footer({ onOpenPledgeModal, onOpenCreateModal }) {
  return (
    <footer className="bg-gradient-to-b from-[#FBF7FF] to-[#F6EFFB] border-t border-[#E9DDF3] pt-12 pb-8 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#E9DDF3]">

          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-xl font-serif font-bold bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 bg-clip-text text-transparent">
                Talesora
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-pink-100 text-pink-800 border border-pink-200">
                Made with love ✨
              </span>
            </div>

            <p className="text-xs text-[#5C4A6C] max-w-sm">
              Turn your feelings into unforgettable stories with photos,
              personal messages and surprise moments.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#51415F] font-semibold">
            <a href="#themes" className="hover:text-pink-700 transition-colors">
              Explore Themes
            </a>

            <a href="#demo" className="hover:text-pink-700 transition-colors">
              Live Demo
            </a>

            <a href="#safety" className="hover:text-pink-700 transition-colors">
              Privacy
            </a>

            <button
              onClick={onOpenPledgeModal}
              className="hover:text-pink-700 transition-colors"
            >
              Safety Pledge
            </button>

            <button
              onClick={onOpenCreateModal}
              className="text-pink-700 hover:text-purple-800 font-bold underline underline-offset-4 transition-colors"
            >
              Create Your Story
            </button>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#665675]">
          <p>
            © {new Date().getFullYear()} Talesora. Every moment deserves a story.
          </p>

          <p className="flex items-center gap-1">
            Made with
            <Heart className="w-3.5 h-3.5 text-pink-600 fill-current" />
            for unforgettable smiles.
          </p>
        </div>

      </div>
    </footer>
  );
}
