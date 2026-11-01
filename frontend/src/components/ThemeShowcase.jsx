
import React, { useState } from 'react';
import {
  Sparkles,
  PartyPopper,
  Film,
  Crown,
  Heart,
  Zap,
  Check,
  ArrowRight
} from 'lucide-react';

import { THEMES, THEME_CATEGORIES } from '../data/themesData';

// Each theme ID is connected to its own image.
const THEME_IMAGES = {
  sakura: '/images/themes/sakura-bg.png',
  galaxy: '/images/themes/galaxy-bg.png',
  scrapbook: null,
  festive: null,
  luxury: null,
  neon: null,

  harrypotter: '/images/themes/harrypotter-bg.jpg',
  marvel: '/images/themes/marvel-bg.jpg',
  strangerthings: '/images/themes/strangerthings-bg.jpg',
  disney: '/images/themes/disney-bg.jpg',
  anime: '/images/themes/anime-bg.jpg',
  starwars: '/images/themes/starwars-bg.jpg'
};

export default function ThemeShowcase({ onSelectThemeAndCreate }) {
  const [activeCategory, setActiveCategory] = useState('general');
  const [selectedThemeId, setSelectedThemeId] = useState('sakura');

  const iconMap = {
    Sparkles,
    PartyPopper,
    Film,
    Crown,
    Heart,
    Zap
  };

  const filteredThemes = THEMES.filter(
    theme => theme.category === activeCategory
  );

  return (
    <section id="themes" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-400/25 text-pink-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Choose Their Dream World
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Themes For Every Personality
          </h2>

          <p className="text-purple-200/80 text-sm sm:text-base">
            Switch between dreamy aesthetics and legendary fandoms.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex justify-center mb-8">
          <div className="p-1.5 rounded-2xl glass-dreamy border border-purple-500/30 flex gap-2 max-w-md w-full">
            {THEME_CATEGORIES.map(category => {
              const isActive = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category.id);

                    const firstTheme = THEMES.find(
                      theme => theme.category === category.id
                    );

                    if (firstTheme) {
                      setSelectedThemeId(firstTheme.id);
                    }
                  }}
                  className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white shadow-lg shadow-pink-500/25'
                      : 'text-purple-300/80 hover:text-white hover:bg-purple-900/30'
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category description */}
        <div className="text-center mb-8">
          <span className="text-xs text-purple-300/70 font-mono">
            {activeCategory === 'general'
              ? '✨ Dreamy aesthetics and handcrafted birthday worlds'
              : '🎬 Explore your favourite movies, fandoms and fantasy worlds'}
          </span>
        </div>

        {/* Image theme cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredThemes.map(theme => {
            const IconComponent = iconMap[theme.icon] || Sparkles;
            const isSelected = selectedThemeId === theme.id;
            const image = THEME_IMAGES[theme.id];

            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => setSelectedThemeId(theme.id)}
                aria-pressed={isSelected}
                className={`relative text-left overflow-hidden rounded-2xl border-2 transition-all duration-300 group hover:-translate-y-1 ${
                  isSelected
                    ? 'border-pink-400 ring-2 ring-pink-400/30 shadow-xl shadow-pink-500/25'
                    : 'border-purple-500/25 hover:border-pink-400/60'
                }`}
              >
                {/* Theme image or fallback background */}
                <div
                  className="relative h-52 sm:h-56 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: image
                      ? `url("${image}")`
                      : `linear-gradient(135deg, ${theme.accentColor}55, #160626 85%)`
                  }}
                >
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10" />

                  {/* Theme icon */}
                  <div
                    className="absolute top-3 left-3 p-2 rounded-xl bg-black/45 backdrop-blur-md border border-white/20"
                    style={{ color: theme.accentColor }}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>

                  {/* Badge */}
                  <span className="absolute top-3 right-3 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20">
                    {theme.badge}
                  </span>

                  {/* Selected indicator */}
                  {isSelected && (
                    <div className="absolute top-12 right-3 w-7 h-7 rounded-full bg-pink-500 flex items-center justify-center shadow-lg">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}

                  {/* Theme details */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-white mb-1 drop-shadow-lg">
                      {theme.name}
                    </h3>

                    <p className="text-xs text-white/85 line-clamp-2">
                      {theme.tagline}
                    </p>
                  </div>
                </div>

                {/* Selection footer */}
                <div className="bg-[#12081e]/95 px-4 py-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-purple-200">
                    {isSelected ? 'Selected theme' : 'Choose this theme'}
                  </span>

                  {isSelected ? (
                    <span className="text-xs font-bold text-pink-300">
                      Selected ✓
                    </span>
                  ) : (
                    <ArrowRight className="w-4 h-4 text-purple-300 group-hover:text-pink-300 transition-colors" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Create button */}
        <div className="flex justify-center mt-9">
          <button
            type="button"
            onClick={() => onSelectThemeAndCreate(selectedThemeId)}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-pink-500/25 hover:scale-105 transition-all"
          >
            Select & Create Wish
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
