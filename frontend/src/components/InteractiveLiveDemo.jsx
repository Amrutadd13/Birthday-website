import React, { useState } from 'react';
import { Sparkles, Lock, Unlock, KeyRound, Flame, Music, Volume2, VolumeX, Heart, Shield, RefreshCw, Send, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { THEMES } from '../data/themesData';

export default function InteractiveLiveDemo({ onOpenCreateModal }) {
  const [recipientName, setRecipientName] = useState('Maya');
  const [milestone, setMilestone] = useState('24th');
  const [selectedThemeId, setSelectedThemeId] = useState('harrypotter');
  const [pinProtection, setPinProtection] = useState(true);
  const [customPin, setCustomPin] = useState('1204');
  const [expiryOption, setExpiryOption] = useState('7d');
  
  // Simulation State
  const [isLocked, setIsLocked] = useState(true);
  const [enteredPin, setEnteredPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const activeTheme = THEMES.find(t => t.id === selectedThemeId) || THEMES[0];

  // Synthesize sweet celebratory chime using Web Audio API
  const playCelebrationChimes = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      const notes = [261.63, 261.63, 293.66, 261.63, 349.23, 329.63]; // Happy Birthday C-C-D-C-F-E
      const times = [0, 0.22, 0.44, 0.66, 0.9, 1.2];

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + times[idx]);
        gain.gain.setValueAtTime(0.12, ctx.currentTime + times[idx]);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + times[idx] + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + times[idx]);
        osc.stop(ctx.currentTime + times[idx] + 0.4);
      });
    } catch (e) {
      console.log('Audio playback note:', e);
    }
  };

  const handleUnlockAttempt = (e) => {
    e.preventDefault();
    if (!pinProtection || enteredPin.trim() === customPin.trim()) {
      setIsLocked(false);
      setPinError(false);
      
      confetti({
        particleCount: 85,
        spread: 75,
        origin: { y: 0.5 },
        colors: ['#f472b6', '#c084fc', '#fbcfe8', '#fcd34d', '#ffffff']
      });

      if (!isMuted) {
        playCelebrationChimes();
      }
    } else {
      setPinError(true);
    }
  };

  const resetSimulation = () => {
    setIsLocked(pinProtection);
    setEnteredPin('');
    setPinError(false);
  };

  const copyDemoLink = () => {
    navigator.clipboard?.writeText(`https://wishvault.app/wish/${recipientName.toLowerCase()}-2026?token=safe-e8f9`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  return (
    <section id="demo" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/25 text-purple-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            <span>Interactive Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Test the Recipient Experience
          </h2>
          <p className="text-purple-200/80 text-sm sm:text-base">
            Try locking with a PIN on the left, then enter the PIN on the right to see the magic unwrap!
          </p>
        </div>

        {/* Playground Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Creator Control Studio */}
          <div className="lg:col-span-5 glass-dreamy rounded-3xl p-6 border border-purple-500/30 space-y-5">
            <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-xl bg-pink-500/15 text-pink-400">
                  <RefreshCw className="w-4 h-4" />
                </span>
                <h3 className="text-base font-bold text-white">Creator Studio</h3>
              </div>
              <button 
                onClick={resetSimulation}
                className="text-xs text-purple-300 hover:text-pink-300 transition-colors"
              >
                Reset
              </button>
            </div>

            {/* Recipient Details */}
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-purple-300/80 mb-1">
                    Their Name
                  </label>
                  <input
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="Recipient Name"
                    className="w-full px-3 py-2 rounded-xl bg-[#140b22] border border-purple-500/30 text-white text-xs focus:border-pink-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-purple-300/80 mb-1">
                    Milestone / Age
                  </label>
                  <input
                    type="text"
                    value={milestone}
                    onChange={(e) => setMilestone(e.target.value)}
                    placeholder="e.g. 24th"
                    className="w-full px-3 py-2 rounded-xl bg-[#140b22] border border-purple-500/30 text-white text-xs focus:border-pink-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Theme Picker (Shows top popular choices across both categories) */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-purple-300/80 mb-1.5">
                  Choose Aesthetic or Fandom
                </label>
                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                  {THEMES.map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => {
                        setSelectedThemeId(theme.id);
                        resetSimulation();
                      }}
                      className={`p-2 rounded-xl text-left border transition-all flex items-center justify-between ${
                        selectedThemeId === theme.id
                          ? 'border-pink-400 bg-pink-500/15 text-white ring-1 ring-pink-400/40'
                          : 'border-purple-500/20 bg-[#140b22]/70 text-purple-200/80 hover:border-purple-500/40'
                      }`}
                    >
                      <span className="text-xs font-semibold truncate">{theme.name}</span>
                      {selectedThemeId === theme.id && <Check className="w-3.5 h-3.5 text-pink-400 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Security Controls */}
              <div className="pt-2 border-t border-purple-500/20 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-pink-400" />
                      Secret PIN Lock
                    </span>
                    <p className="text-[11px] text-purple-300/70">Requires PIN to view media</p>
                  </div>
                  <button
                    onClick={() => {
                      const next = !pinProtection;
                      setPinProtection(next);
                      setIsLocked(next);
                    }}
                    className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ${
                      pinProtection ? 'bg-pink-500' : 'bg-purple-900/60'
                    }`}
                  >
                    <div
                      className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                        pinProtection ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {pinProtection && (
                  <div className="p-2.5 rounded-xl bg-[#140b22] border border-purple-500/30 flex items-center justify-between">
                    <span className="text-xs text-purple-200">Test PIN:</span>
                    <input
                      type="text"
                      maxLength={6}
                      value={customPin}
                      onChange={(e) => setCustomPin(e.target.value)}
                      className="w-20 text-center font-mono font-bold text-pink-300 py-1 px-2 rounded-lg bg-[#0e0716] border border-purple-500/40 text-xs focus:outline-none"
                    />
                  </div>
                )}

                {/* Auto Destruct Selector */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-purple-200 flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-rose-400" /> Auto-Destruct
                  </span>
                  <div className="flex gap-1.5">
                    {['24h', '7d', '30d'].map((item) => (
                      <button
                        key={item}
                        onClick={() => setExpiryOption(item)}
                        className={`px-2.5 py-1 text-[11px] rounded-lg border font-semibold transition-all ${
                          expiryOption === item
                            ? 'bg-pink-500/20 border-pink-400 text-pink-200'
                            : 'border-purple-500/20 bg-[#140b22] text-purple-300/70'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Quick Share Link Simulation */}
            <div className="pt-2 border-t border-purple-500/20">
              <button
                onClick={copyDemoLink}
                className="w-full py-2 px-3 rounded-xl bg-[#140b22] hover:bg-[#1a0f2c] border border-purple-500/30 text-purple-200 text-xs font-medium flex items-center justify-between transition-all"
              >
                <div className="flex items-center gap-1.5 truncate">
                  <Send className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                  <span className="font-mono text-[11px] truncate">wishvault.app/wish/{recipientName.toLowerCase()}-...</span>
                </div>
                <span className="text-pink-300 font-semibold shrink-0">
                  {copiedLink ? 'Copied!' : 'Copy Link'}
                </span>
              </button>
            </div>

          </div>

          {/* Right Panel: Simulated Recipient Mobile Screen */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto rounded-3xl glass-dreamy border border-purple-500/30 shadow-2xl overflow-hidden bg-[#10071c] min-h-[500px] flex flex-col justify-between">
              
              {/* Simulated Browser Bar */}
              <div className="bg-[#170a28] border-b border-purple-500/20 px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#0e0716] text-purple-300/80 text-[11px] font-mono border border-purple-500/20 ml-1">
                    <Lock className="w-2.5 h-2.5 text-pink-400" />
                    <span>wishvault.app/wish/{recipientName.toLowerCase()}-magic</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-1 rounded-lg bg-purple-950/60 text-purple-300 hover:text-white"
                    title={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-pink-400" />}
                  </button>
                </div>
              </div>

              {/* Dynamic View: Locked State vs Unlocked Celebration */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center items-center text-center">
                
                {isLocked ? (
                  /* ================= LOCKED SCREEN ================= */
                  <div className="max-w-sm w-full mx-auto space-y-5 py-4">
                    <div className="relative mx-auto w-16 h-16 rounded-3xl bg-gradient-to-tr from-pink-500 to-purple-500 p-0.5 shadow-xl shadow-pink-500/20 flex items-center justify-center">
                      <div className="w-full h-full bg-[#130822] rounded-3xl flex items-center justify-center">
                        <Lock className="w-7 h-7 text-pink-400 animate-pulse" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-xl font-serif font-bold text-white">
                        A Private Surprise For {recipientName}! 🎁
                      </h4>
                      <p className="text-xs text-purple-200/70">
                        Enter the secret passcode to unlock photos and video greetings.
                      </p>
                    </div>

                    <form onSubmit={handleUnlockAttempt} className="space-y-3">
                      <input
                        type="password"
                        maxLength={6}
                        value={enteredPin}
                        onChange={(e) => {
                          setEnteredPin(e.target.value);
                          setPinError(false);
                        }}
                        placeholder="Enter 4-Digit PIN"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#150a24] border text-center text-base font-mono tracking-widest text-pink-200 focus:outline-none focus:border-pink-400 border-purple-500/30"
                      />

                      {pinError && (
                        <p className="text-xs text-rose-400 font-medium">
                          Incorrect PIN! (Tip: Enter <span className="font-mono underline">{customPin}</span>)
                        </p>
                      )}

                      <button
                        type="submit"
                        className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 font-bold text-white shadow-lg shadow-pink-500/25 transition-all flex items-center justify-center gap-2 text-xs"
                      >
                        <Unlock className="w-4 h-4" />
                        <span>Unlock Surprise</span>
                      </button>
                    </form>
                  </div>
                ) : (
                  /* ================= UNLOCKED THEMED CELEBRATION ================= */
                  <div className={`w-full h-full rounded-2xl p-6 bg-gradient-to-b ${activeTheme.gradient} border border-purple-500/30 shadow-inner space-y-5 animate-fadeIn`}>
                    
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#11071d]/80 border border-purple-500/30 text-pink-200">
                        Theme: {activeTheme.name}
                      </span>
                      <button
                        onClick={resetSimulation}
                        className="text-xs px-2 py-0.5 rounded-lg bg-[#11071d]/80 border border-purple-500/30 text-purple-300 hover:text-white"
                      >
                        Re-lock 🔒
                      </button>
                    </div>

                    <div className="space-y-1">
                      <div className="inline-block p-1 rounded-full bg-pink-500/20 text-pink-300 mb-0.5">
                        <Heart className="w-4 h-4 fill-current text-pink-400" />
                      </div>
                      <h3 className="text-2xl font-serif font-bold text-white">
                        Happy {milestone} Birthday, {recipientName}! 🎉
                      </h3>
                      <p className="text-sm font-handwriting text-pink-200/90 max-w-sm mx-auto">
                        "{activeTheme.sampleNote}"
                      </p>
                    </div>

                    {/* Smooth Photo Reveal Carousel Cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
                      <div className="photo-card-hover rounded-xl overflow-hidden border border-white/20 aspect-square shadow-md">
                        <img 
                          src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&auto=format&fit=crop&q=80" 
                          alt="Party balloons" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="photo-card-hover rounded-xl overflow-hidden border border-white/20 aspect-square shadow-md">
                        <img 
                          src="https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400&auto=format&fit=crop&q=80" 
                          alt="Friends laughing" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="photo-card-hover rounded-xl overflow-hidden border border-white/20 aspect-square shadow-md col-span-2 sm:col-span-1">
                        <img 
                          src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400&auto=format&fit=crop&q=80" 
                          alt="Cake candles" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#0c0516]/70 border border-purple-500/20 flex items-center justify-between text-xs text-purple-200">
                      <div className="flex items-center gap-1.5">
                        <Music className="w-3.5 h-3.5 text-pink-400" />
                        <span>Soundtrack: {activeTheme.previewBadge}</span>
                      </div>
                      <span className="text-rose-400 text-[11px]">Expires in {expiryOption}</span>
                    </div>

                  </div>
                )}

              </div>

              {/* Bottom bar */}
              <div className="bg-[#170a28] border-t border-purple-500/20 px-5 py-3 flex items-center justify-between text-xs">
                <span className="text-purple-300/80">Ready to surprise someone special?</span>
                <button
                  onClick={onOpenCreateModal}
                  className="px-3.5 py-1.5 rounded-xl bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs shadow-md shadow-pink-500/20"
                >
                  Create Wish
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
