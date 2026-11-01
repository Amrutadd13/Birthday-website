
import React from 'react';
import {
  Gift,
  Shield,
  Lock,
  Sparkles,
  Heart,
  Flame,
  ArrowRight,
  Play,
  Camera,
  Mic,
  Star
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function HeroSection({ onOpenCreateModal }) {
  const triggerCelebration = () => {
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#f472b6', '#c084fc', '#fbcfe8', '#fcd34d', '#ffffff']
    });
  };

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">

      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-gradient-to-b from-rose-500/15 via-purple-500/15 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left: Main introduction */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-950/50 border border-pink-400/25 text-xs font-semibold">
              <Sparkles className="w-4 h-4 text-pink-400" />
              <span className="bg-gradient-to-r from-pink-300 to-purple-200 bg-clip-text text-transparent">
                Every memory deserves a beautiful story
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-bold tracking-tight text-white leading-[1.15]">
              Turn Your Feelings
              <br />
              Into Something
              <br />
              <span className="bg-gradient-to-r from-rose-300 via-pink-300 to-violet-300 bg-clip-text text-transparent italic">
                Unforgettable.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-purple-100/80 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Some moments deserve more than an ordinary message.
              Create a personal experience filled with photographs,
              heartfelt words and special surprises for the people
              who make your life beautiful.
            </p>

            {/* Occasion tags */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
              {[
                '🎂 Birthdays',
                '💞 Anniversaries',
                '🎓 Graduations',
                '🌷 Friendship',
                '✨ Special Moments'
              ].map((occasion) => (
                <span
                  key={occasion}
                  className="px-3 py-1.5 rounded-full text-xs font-medium text-pink-100/90 bg-purple-950/40 border border-purple-400/20"
                >
                  {occasion}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-3">

              <button
                onClick={onOpenCreateModal}
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-violet-600 hover:from-rose-600 hover:to-violet-700 font-bold text-white shadow-xl shadow-pink-500/25 hover:shadow-pink-500/40 hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2.5 text-sm sm:text-base"
              >
                <Gift className="w-5 h-5" />
                <span>Create Your Story</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={triggerCelebration}
                className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-purple-950/40 hover:bg-purple-900/40 text-pink-200 hover:text-white font-semibold transition-all border border-pink-400/25 flex items-center justify-center gap-2 text-sm"
              >
                <Sparkles className="w-4 h-4 text-pink-400" />
                <span>Celebrate a Moment</span>
              </button>

            </div>

            {/* Feature highlights */}
            <div className="grid grid-cols-3 gap-2.5 pt-5 max-w-lg mx-auto lg:mx-0">

              <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-400/15 text-center">
                <Camera className="w-5 h-5 text-pink-400 mx-auto mb-2" />
                <span className="text-[11px] text-pink-100 font-medium block">
                  Photo Memories
                </span>
              </div>

              <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-400/15 text-center">
                <Lock className="w-5 h-5 text-violet-300 mx-auto mb-2" />
                <span className="text-[11px] text-pink-100 font-medium block">
                  PIN Video Reveal
                </span>
              </div>

              <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-400/15 text-center">
                <Heart className="w-5 h-5 text-rose-400 mx-auto mb-2" />
                <span className="text-[11px] text-pink-100 font-medium block">
                  Made Personal
                </span>
              </div>

            </div>
          </div>

          {/* Right: Experience preview */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-sm sm:max-w-md">

              <div className="absolute -inset-2 bg-gradient-to-r from-pink-500/25 via-purple-500/30 to-rose-400/25 rounded-3xl blur-xl opacity-70 animate-pulse-glow" />

              <div className="relative rounded-3xl border border-pink-400/25 overflow-hidden shadow-2xl bg-[#140a24]/90 backdrop-blur-xl p-5 space-y-5">

                {/* Browser bar */}
                <div className="flex items-center justify-between border-b border-purple-400/20 pb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
                    <span className="ml-2 text-[11px] font-mono text-purple-300/70">
                      heartscript · your story
                    </span>
                  </div>

                  <span className="flex items-center gap-1 text-[10px] font-mono text-pink-300 bg-pink-500/10 px-2 py-1 rounded-full border border-pink-500/25">
                    <Lock className="w-2.5 h-2.5" />
                    Private
                  </span>
                </div>

                {/* Preview card */}
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#2a123c] via-[#1c102d] to-[#12051d] border border-pink-500/20 p-5 text-center space-y-4">

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 text-xs font-medium border border-purple-400/25">
                    <Sparkles className="w-3 h-3 text-pink-300" />
                    A little moment, made special
                  </div>

                  {/* Image preview */}
                  <div className="relative mx-auto w-44 h-44 rounded-2xl p-1.5 bg-gradient-to-tr from-pink-400 via-rose-300 to-purple-400 shadow-xl shadow-pink-500/20 rotate-1">
                    <div className="w-full h-full rounded-xl overflow-hidden relative">
                      <img
                        src="https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400&auto=format&fit=crop&q=80"
                        alt="A beautiful celebration memory"
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-purple-950/70 via-transparent to-transparent flex items-end justify-center pb-3">
                        <span className="text-[11px] text-white font-medium">
                          A memory to treasure
                        </span>
                      </div>
                    </div>

                    <div className="absolute -bottom-2 -right-2 bg-pink-500 rounded-full p-1.5 shadow-md">
                      <Heart className="w-4 h-4 text-white fill-current" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-2xl font-serif font-bold text-white">
                      To Someone Special 💖
                    </h3>

                    <p className="text-sm text-pink-200/90 italic">
                      "A thousand memories, one beautiful story."
                    </p>
                  </div>

                  {/* Experience features */}
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-[11px] text-purple-200">

                    <span className="px-2.5 py-1 rounded-md bg-purple-950/80 border border-purple-500/30 flex items-center gap-1">
                      <Camera className="w-3 h-3 text-pink-400" />
                      Photos
                    </span>

                    <span className="px-2.5 py-1 rounded-md bg-purple-950/80 border border-purple-500/30 flex items-center gap-1">
                      <Mic className="w-3 h-3 text-pink-400" />
                      Voice
                    </span>

                    <span className="px-2.5 py-1 rounded-md bg-purple-950/80 border border-purple-500/30 flex items-center gap-1">
                      <Play className="w-3 h-3 text-pink-400" />
                      Surprise
                    </span>

                  </div>

                  <div className="flex items-center justify-center gap-1 text-[10px] text-pink-300/80">
                    <Star className="w-3 h-3" />
                    A personal experience, created with love
                  </div>

                </div>

                {/* Bottom message */}
                <div className="flex items-center justify-between text-xs px-1 text-purple-300/80">
                  <span className="flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-purple-300" />
                    Your memories, your control
                  </span>

                  <a
                    href="#how-it-works"
                    className="text-pink-400 hover:text-pink-300 font-semibold underline underline-offset-2"
                  >
                    Explore →
                  </a>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
