import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
   Heart,
   ChevronLeft,
   ChevronRight,
   Lock,
   Unlock,
   Sparkles,
   Image as ImageIcon,
   Gift,
   WandSparkles,
   Play,
   Star,
   ArrowRight,
} from 'lucide-react';
const API_BASE = (
   import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
).replace(/\/$/, '');
const THEMES = {
   marvel: {
      name: 'Marvel',
      emoji: '⚡',
      background: 'bg-gradient-to-br from-slate-950 via-red-950 to-blue-950',
      card: 'bg-slate-950/80 border-red-400/40',
      accent: 'text-red-300',
      secondary: 'text-blue-100',
      button: 'bg-red-600 hover:bg-red-500',
      glow: 'shadow-red-900/40',
      decoration: '🛡️',
      heading: 'font-black tracking-wide uppercase',
      message: 'bg-blue-950/70 border-yellow-400/40',
   },
   'harry-potter': {
      name: 'Harry Potter',
      emoji: '🪄',
      background: 'bg-gradient-to-br from-[#100b20] via-[#35152c] to-[#160e24]',
      card: 'bg-[#24152c]/90 border-yellow-600/50',
      accent: 'text-yellow-300',
      secondary: 'text-amber-50',
      button: 'bg-[#8b2635] hover:bg-[#a83242]',
      glow: 'shadow-amber-900/30',
      decoration: '✨',
      heading: 'font-serif tracking-wide',
      message: 'bg-[#ead9b5] text-[#39251d] border-yellow-700/50',
   },
   sakura: {
      name: 'Sakura',
      emoji: '🌸',
      background: 'bg-gradient-to-br from-[#2c1029] via-[#572746] to-[#25112c]',
      card: 'bg-pink-950/60 border-pink-300/40',
      accent: 'text-pink-200',
      secondary: 'text-rose-50',
      button: 'bg-pink-500 hover:bg-pink-400',
      glow: 'shadow-pink-900/40',
      decoration: '🌸',
      heading: 'font-serif',
      message: 'bg-rose-950/60 border-pink-300/40',
   },
   galaxy: {
      name: 'Galaxy',
      emoji: '🌌',
      background: 'bg-gradient-to-br from-[#08091d] via-[#25104b] to-[#100d2c]',
      card: 'bg-purple-950/60 border-purple-300/40',
      accent: 'text-violet-200',
      secondary: 'text-indigo-50',
      button: 'bg-violet-600 hover:bg-violet-500',
      glow: 'shadow-violet-900/40',
      decoration: '✦',
      heading: 'font-bold tracking-wide',
      message: 'bg-indigo-950/60 border-violet-300/40',
   },
   romantic: {
      name: 'Romantic',
      emoji: '🌹',
      background: 'bg-gradient-to-br from-[#0d1029] via-[#321b3b] to-[#170d28]',
      card: 'bg-purple-950/60 border-rose-300/40',
      accent: 'text-rose-200',
      secondary: 'text-pink-50',
      button: 'bg-rose-600 hover:bg-rose-500',
      glow: 'shadow-rose-900/40',
      decoration: '🌹',
      heading: 'font-serif italic',
      message: 'bg-rose-950/50 border-rose-300/40',
   },
};
const DEFAULT_THEME = {
   name: 'Special Moment',
   emoji: '🎂',
   background: 'bg-gradient-to-br from-[#0d0716] via-[#28103c] to-[#11091e]',
   card: 'bg-purple-950/60 border-pink-400/30',
   accent: 'text-pink-300',
   secondary: 'text-pink-50',
   button: 'bg-pink-500 hover:bg-pink-400',
   glow: 'shadow-pink-900/30',
   decoration: '💖',
   heading: 'font-bold',
   message: 'bg-purple-950/60 border-pink-400/30',
};
function getTheme(themeId) {
  const rawId = String(themeId || 'sakura').toLowerCase().replace(/_/g, '-');
  const id = rawId === 'harrypotter' ? 'harry-potter' : rawId;
  let selectedTheme = DEFAULT_THEME;
  if (id === 'marvel') selectedTheme = THEMES.marvel;
  else if (id === 'harry-potter') selectedTheme = THEMES['harry-potter'];
  else if (id === 'sakura') selectedTheme = THEMES.sakura;
  else if (id === 'galaxy') selectedTheme = THEMES.galaxy;
  else if (id === 'romantic' || id === 'luxury') {
    selectedTheme = { ...THEMES.romantic, name: id === 'luxury' ? 'Luxury' : 'Romantic',
      ...(id === 'luxury' ? { accent: 'text-amber-200', secondary: 'text-yellow-50', button: 'bg-amber-600 hover:bg-amber-500', card: 'bg-amber-950/50 border-amber-300/40', message: 'bg-amber-950/50 border-amber-300/40' } : {}) };
  } else if (id === 'strangerthings') {
    selectedTheme = { ...THEMES.marvel, name: 'Stranger Things', emoji: '🚲', background: 'bg-gradient-to-br from-[#100609] via-[#3b090f] to-[#120711]', card: 'bg-red-950/70 border-red-400/40', accent: 'text-red-300', secondary: 'text-rose-50', button: 'bg-red-700 hover:bg-red-600', message: 'bg-red-950/60 border-red-400/40' };
  } else {
    const extraThemes = {
      disney: { name: 'Disney', emoji: '✨', background: 'bg-gradient-to-br from-[#100b2b] via-[#33205e] to-[#160d35]', card: 'bg-indigo-950/70 border-violet-300/40', accent: 'text-violet-200', secondary: 'text-indigo-50', button: 'bg-violet-600 hover:bg-violet-500', message: 'bg-indigo-950/60 border-violet-300/40' },
      anime: { name: 'Anime', emoji: '⚡', background: 'bg-gradient-to-br from-[#090e25] via-[#172e59] to-[#170d35]', card: 'bg-blue-950/70 border-cyan-300/40', accent: 'text-cyan-200', secondary: 'text-blue-100', button: 'bg-cyan-600 hover:bg-cyan-500', message: 'bg-blue-950/60 border-cyan-300/40' },
      scrapbook: { name: 'Scrapbook', emoji: '📷', background: 'bg-gradient-to-br from-[#24170f] via-[#4a3026] to-[#21151b]', card: 'bg-amber-950/65 border-orange-200/40', accent: 'text-orange-200', secondary: 'text-amber-50', button: 'bg-orange-600 hover:bg-orange-500', message: 'bg-amber-950/60 border-orange-200/40' },
      festive: { name: 'Festive', emoji: '🎉', background: 'bg-gradient-to-br from-[#210d24] via-[#57172f] to-[#17103a]', card: 'bg-fuchsia-950/65 border-yellow-300/40', accent: 'text-yellow-200', secondary: 'text-pink-50', button: 'bg-fuchsia-600 hover:bg-fuchsia-500', message: 'bg-fuchsia-950/60 border-yellow-300/40' },
      neon: { name: 'Neon', emoji: '⚡', background: 'bg-gradient-to-br from-[#030b18] via-[#082b3b] to-[#160b30]', card: 'bg-slate-950/75 border-cyan-300/40', accent: 'text-cyan-200', secondary: 'text-sky-50', button: 'bg-cyan-600 hover:bg-cyan-500', message: 'bg-slate-950/70 border-cyan-300/40' },
      starwars: { name: 'Star Wars', emoji: '🌌', background: 'bg-gradient-to-br from-[#030611] via-[#101b38] to-[#080b19]', card: 'bg-slate-950/75 border-blue-300/40', accent: 'text-blue-200', secondary: 'text-slate-50', button: 'bg-blue-600 hover:bg-blue-500', message: 'bg-slate-950/70 border-blue-300/40' }
    };
    if (extraThemes[id]) selectedTheme = { ...DEFAULT_THEME, ...extraThemes[id] };
  }
  return { ...selectedTheme, id };
}
const CINEMATIC_THEMES = {
   sakura: { symbols: ["🌸", "🌸", "✿"], effect: "petals" },
   galaxy: { symbols: ["✦", "✧", "✨"], effect: "stars" },
   romantic: { symbols: ["♥", "🌹", "♡"], effect: "hearts" },
   luxury: { symbols: ["✧", "✦", "✧"], effect: "gold" },
   festive: { symbols: ["🎊", "✦", "🎉"], effect: "confetti" },
   scrapbook: { symbols: ["📷", "✉", "♡"], effect: "memories" },
   neon: { symbols: ["⚡", "✦", "⚡"], effect: "neon" },
   marvel: { symbols: ["⚡", "✦", "✧"], effect: "energy" },
   "harry-potter": { symbols: ["✨", "🪄", "✦"], effect: "magic" },
   strangerthings: { symbols: ["✦", "⚡", "✧"], effect: "stranger" },
   disney: { symbols: ["✨", "⭐", "✧"], effect: "enchanted" },
   anime: { symbols: ["✦", "⚡", "✨"], effect: "streaks" },
   starwars: { symbols: ["✦", "✧", "★"], effect: "stars" },
};
const CINEMATIC_PARTICLES = Array.from({ length: 18 }, (_, index) => ({
   id: index,
   left: `${(index * 37 + 11) % 100}%`,
   delay: `${(index % 9) * -1.7}s`,
   duration: `${10 + (index % 7) * 2}s`,
   size: `${12 + (index % 4) * 8}px`,
}));
export default function WishRevealPage() {
   const { token } = useParams();
   const [wish, setWish] = useState(null);
   const [photos, setPhotos] = useState([]);
   const [photoCaptions, setPhotoCaptions] = useState([]);
   const [photoIndex, setPhotoIndex] = useState(0);
   const [clues, setClues] = useState([]);
   const [clueIndex, setClueIndex] = useState(0);
   const [pin, setPin] = useState('');
   const [videoUrl, setVideoUrl] = useState('');
   const [stage, setStage] = useState('loading');
   const [error, setError] = useState('');
   const [loadingVideo, setLoadingVideo] = useState(false);
   const theme = getTheme(wish?.themeId);
   useEffect(() => {
      let cancelled = false;
      async function loadWish() {
         try {
            const response = await fetch(
               `${API_BASE}/api/wishes/${token}`
            );
            if (!response.ok) {
               throw new Error(
                  'This story could not be found or may have expired.'
               );
            }
            const data = await response.json();
            const photoResponse = await fetch(
               `${API_BASE}/api/wishes/${token}/photos`
            );
            if (!photoResponse.ok) {
               throw new Error('Could not load the photos for this story.');
            }
            const photoData = await photoResponse.json();
            const photoList = photoData.photos || [];
            const captionList = photoData.captions || [];
            if (cancelled) return;
setWish(data);
setClues(data.clues || []);
setPhotoCaptions(captionList);
setPhotos(
   photoList.map(filename =>
      `${API_BASE}/api/wishes/${token}/photos/${encodeURIComponent(filename)}`
   )
);
            // Always show the message after photos,
            // whether or not the story contains a video.
            setStage('message');
            if (photoList.length > 0) {
               setStage('photos');
            }
         } catch (err) {
            if (!cancelled) {
               setError(err.message || 'Something went wrong.');
               setStage('error');
            }
         }
      }
      loadWish();
      return () => {
         cancelled = true;
      };
   }, [token]);
   useEffect(() => {
      return () => {
         if (videoUrl) URL.revokeObjectURL(videoUrl);
      };
   }, [videoUrl]);
   const nextPhoto = () => {
      if (photoIndex < photos.length - 1) {
         setPhotoIndex(current => current + 1);
      } else {
         setStage('message');
      }
   };
   const previousPhoto = () => {
      setPhotoIndex(current => Math.max(0, current - 1));
   };
   const nextClue = () => {
      if (clueIndex < clues.length - 1) {
         setClueIndex(current => current + 1);
      } else {
         setStage('pin');
      }
   };
   const unlockVideo = async (event) => {
      event.preventDefault();
      setError('');
      if (!/^\d{4}$/.test(pin)) {
         setError('Please enter your 4-digit PIN.');
         return;
      }
      setLoadingVideo(true);
      try {
         const response = await fetch(
            `${API_BASE}/api/wishes/${token}/unlock`,
            {
               method: 'POST',
               headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify({ pin }),
            }
         );
         if (!response.ok) {
            const result = await response.json().catch(() => ({}));
            throw new Error(
               result.error || 'Incorrect PIN. Please try again!'
            );
         }
         const videoBlob = await response.blob();
         if (!videoBlob.type.startsWith('video/')) {
            throw new Error('The server did not return a valid video.');
         }
         setVideoUrl(URL.createObjectURL(videoBlob));
         setStage('video');
      } catch (err) {
         setError(err.message || 'Could not unlock the video.');
      } finally {
         setLoadingVideo(false);
      }
   };
const PageShell = ({ children }) => {
  const cinematic = CINEMATIC_THEMES[theme.id] || CINEMATIC_THEMES.sakura;
  return (
    <main className={`relative isolate min-h-screen overflow-hidden ${theme.background} text-white`}>
      <style>{`
        .cinematic-bg{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;isolation:isolate}
        .cinematic-bg::before,.cinematic-bg::after{content:"";position:absolute;inset:-20%;pointer-events:none;opacity:.5;animation:cinematic-ambient 18s ease-in-out infinite alternate}
        .cinematic-bg::before{background:radial-gradient(ellipse at 20% 25%,var(--cinematic-glow-a),transparent 45%),radial-gradient(ellipse at 80% 75%,var(--cinematic-glow-b),transparent 42%);filter:blur(28px)}
        .cinematic-bg::after{background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.055) 50%,transparent 65%);transform:translateX(-30%);animation-duration:24s}
        .cinematic-particle{position:absolute;top:-12%;opacity:0;animation:cinematic-float linear infinite;will-change:transform,opacity;text-shadow:0 0 14px var(--cinematic-glow-a);filter:drop-shadow(0 0 7px var(--cinematic-glow-b))}
        .cinematic-petals{--cinematic-glow-a:rgba(255,155,205,.5);--cinematic-glow-b:rgba(255,190,220,.65)}
        .cinematic-stars{--cinematic-glow-a:rgba(120,145,255,.5);--cinematic-glow-b:rgba(180,190,255,.7)}
        .cinematic-hearts{--cinematic-glow-a:rgba(255,80,145,.45);--cinematic-glow-b:rgba(255,130,170,.7)}
        .cinematic-gold{--cinematic-glow-a:rgba(255,190,65,.45);--cinematic-glow-b:rgba(255,220,130,.75)}
        .cinematic-confetti{--cinematic-glow-a:rgba(255,90,180,.4);--cinematic-glow-b:rgba(255,220,90,.7)}
        .cinematic-memories{--cinematic-glow-a:rgba(255,190,130,.4);--cinematic-glow-b:rgba(255,225,180,.65)}
        .cinematic-neon{--cinematic-glow-a:rgba(0,230,255,.5);--cinematic-glow-b:rgba(80,255,255,.8)}
        .cinematic-energy{--cinematic-glow-a:rgba(255,55,65,.5);--cinematic-glow-b:rgba(70,140,255,.7)}
        .cinematic-magic{--cinematic-glow-a:rgba(190,145,255,.5);--cinematic-glow-b:rgba(255,225,140,.7)}
        .cinematic-stranger{--cinematic-glow-a:rgba(255,25,35,.55);--cinematic-glow-b:rgba(255,75,45,.7)}
        .cinematic-enchanted{--cinematic-glow-a:rgba(255,220,130,.5);--cinematic-glow-b:rgba(190,150,255,.7)}
        .cinematic-streaks{--cinematic-glow-a:rgba(50,180,255,.5);--cinematic-glow-b:rgba(255,255,255,.7)}
        @keyframes cinematic-float{0%{transform:translate3d(0,-5vh,0) rotate(0deg) scale(.8);opacity:0}15%{opacity:.72}85%{opacity:.65}100%{transform:translate3d(42px,112vh,0) rotate(360deg) scale(1.15);opacity:0}}
        @keyframes cinematic-ambient{from{transform:translate3d(-2%,-1%,0) scale(.96)}to{transform:translate3d(2%,1%,0) scale(1.06)}}
        @media(prefers-reduced-motion:reduce){.cinematic-particle,.cinematic-bg::before,.cinematic-bg::after{animation:none!important}.cinematic-particle{opacity:.22}}
      `}</style>
      <div aria-hidden="true" className={`cinematic-bg cinematic-${cinematic.effect}`}>
        {CINEMATIC_PARTICLES.map((particle,index)=>(
          <span key={particle.id} className="cinematic-particle" style={{left:particle.left,animationDelay:particle.delay,animationDuration:particle.duration,fontSize:particle.size}}>
            {cinematic.symbols[index % cinematic.symbols.length]}
          </span>
        ))}
      </div>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-black/20" />
      <div className="relative z-10 flex min-h-screen flex-col items-center px-4 py-8 sm:px-8 sm:py-12">
        <div className="mx-auto w-full max-w-5xl">{children}</div>
        <footer className="mt-auto pt-12 text-center text-xs text-white/75">Made with love · Talesora {theme.emoji}</footer>
      </div>
    </main>
  );
};
const PrimaryButton = ({ children, onClick, type = 'button', disabled = false }) => (
      <button
         type={type}
         onClick={onClick}
         disabled={disabled}
         className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 ${theme.button}`}
      >
         {children}
      </button>
   );
   const Card = ({ children, className = '' }) => (
      <div
         className={`rounded-3xl border p-5 shadow-2xl backdrop-blur-xl sm:p-8 ${theme.card} ${theme.glow} ${className}`}
      >
         {children}
      </div>
   );
   if (stage === 'loading') {
      return (
         <PageShell>
            <div className="min-h-[65vh] flex flex-col items-center justify-center text-center">
               <Sparkles className={`w-14 h-14 animate-pulse ${theme.accent}`} />
               <h1 className={`mt-6 text-2xl sm:text-3xl ${theme.heading}`}>
                  Preparing your surprise...
               </h1>
               <p className={`mt-3 ${theme.secondary}`}>
                  Something special is waiting for you.
               </p>
            </div>
         </PageShell>
      );
   }
   if (stage === 'error') {
      return (
         <PageShell>
            <div className="min-h-[65vh] flex flex-col items-center justify-center text-center">
               <div className="text-6xl">🥺</div>
               <h1 className="mt-6 text-3xl font-bold">Oops!</h1>
               <p className={`mt-3 ${theme.secondary}`}>{error}</p>
               <p className="mt-6 text-sm text-white/50">
                  Please check your link or contact the person who created this surprise.
               </p>
            </div>
         </PageShell>
      );
   }
   return (
      <PageShell>
         {/* Story header */}
         {stage !== 'video' && (
            <header className="mb-10 text-center">
               <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full border ${theme.card} shadow-xl`}>
                  <span className="text-3xl">{theme.emoji}</span>
               </div>
               <p className={`mt-5 text-xs font-semibold uppercase tracking-[0.35em] ${theme.accent}`}>
                  A special surprise for
               </p>
               <h1 className={`mt-3 text-4xl sm:text-6xl ${theme.heading}`}>
                  {wish?.recipientName || 'Someone Special'}
               </h1>
               {wish?.milestone && (
                  <p className={`mt-3 text-base sm:text-lg ${theme.secondary}`}>
                     {wish.milestone}
                  </p>
               )}
               <div className={`mx-auto mt-5 h-1 w-20 rounded-full ${theme.button}`} />
            </header>
         )}
         {/* PHOTOS */}
         {stage === 'photos' && (
            <section className="mx-auto w-full max-w-3xl text-center">
               <div className="mb-7">
                  <p className={`text-sm uppercase tracking-widest ${theme.accent}`}>
                     Chapter one
                  </p>
                  <h2 className={`mt-2 text-2xl sm:text-3xl ${theme.heading}`}>
                     <ImageIcon className="mr-2 inline h-6 w-6" />
                     Beautiful memories
                  </h2>
                  <p className={`mt-2 ${theme.secondary}`}>
                     Every picture holds a special moment.
                  </p>
               </div>
               <Card className="overflow-hidden">
                  <div className="relative flex min-h-[250px] items-center justify-center overflow-hidden rounded-2xl bg-black/30">
                     <img
                        key={photos[photoIndex]}
                        src={photos[photoIndex]}
                        alt={`Memory ${photoIndex + 1}`}
                        className="max-h-[60vh] w-full object-contain animate-[fadeIn_0.5s_ease-in-out]"
                        onError={() => setError('One of the photos could not be displayed.')}
                     />
                  </div>
                  {photoCaptions[photoIndex]?.trim() && (
                     <div className={`mt-5 rounded-2xl border border-white/15 bg-black/25 px-5 py-4 text-left backdrop-blur-sm ${theme.secondary}`}>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-90">A little note</p>
                        <p className="mt-2 whitespace-pre-wrap text-base leading-relaxed">
                           {photoCaptions[photoIndex]}
                        </p>
                     </div>
                  )}
                  <div className="mt-5 flex items-center justify-between gap-3">
                     <span className={`text-sm ${theme.secondary}`}>
                        Memory {photoIndex + 1} / {photos.length}
                     </span>
                     <span className={`text-sm ${theme.accent}`}>
                        {Math.round(((photoIndex + 1) / photos.length) * 100)}% explored
                     </span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                     <div
                        className={`h-full rounded-full transition-all duration-500 ${theme.button}`}
                        style={{
                           width: `${((photoIndex + 1) / photos.length) * 100}%`,
                        }}
                     />
                  </div>
                  <div className="mt-7 flex items-center justify-between gap-3">
                     <button
                        onClick={previousPhoto}
                        disabled={photoIndex === 0}
                        className="rounded-full border border-white/20 px-4 py-3 transition hover:bg-white/10 disabled:opacity-30"
                     >
                        <ChevronLeft className="inline h-4 w-4" />
                        <span className="hidden sm:inline"> Previous</span>
                     </button>
                     <PrimaryButton onClick={nextPhoto}>
                        {photoIndex === photos.length - 1 ? 'Read your message' : 'Next memory'}
                        <ChevronRight className="h-4 w-4" />
                     </PrimaryButton>
                  </div>
               </Card>
            </section>
         )}
         {/* PERSONAL MESSAGE */}
         {stage === 'message' && (
            <section className="mx-auto w-full max-w-2xl text-center">
               <div className="mb-7">
                  <Gift className={`mx-auto h-12 w-12 ${theme.accent}`} />
                  <p className={`mt-4 text-sm uppercase tracking-widest ${theme.accent}`}>
                     Chapter two
                  </p>
                  <h2 className={`mt-2 text-3xl sm:text-4xl ${theme.heading}`}>
                     A message from the heart
                  </h2>
               </div>
               <Card className={theme.message}>
                  <div className="mb-5 text-3xl">💌</div>
                  <p className="whitespace-pre-wrap text-left text-base leading-8 sm:text-lg">
                     {wish?.message ||
                        'You are special, and you deserve all the happiness in the world. This moment is yours to celebrate. ❤️'}
                  </p>
                  <div className="mt-7 border-t border-current/20 pt-5 text-right">
                     <p className="font-serif italic">
                        With lots of love ❤️
                     </p>
                  </div>
               </Card>
               <p className={`mt-6 text-lg ${theme.secondary}`}>
                  Sending love to {wish?.recipientName}! ❤️
               </p>
               {wish?.hasAudio && (
                  <Card className={`mt-8 ${theme.card}`}>
                     <div className="mb-4 text-3xl">🎙️</div>
                     <h3 className={`mb-2 text-xl font-semibold ${theme.accent}`}>
                        A voice note for you
                     </h3>
                     <p className={`mb-4 text-sm ${theme.secondary}`}>
                        Press play to hear a message recorded especially for you.
                     </p>
                     <audio
                        controls
                        preload="metadata"
                        className="w-full"
                        src={`${API_BASE}/api/wishes/${token}/audio`}
                     >
                        Your browser does not support audio playback.
                     </audio>
                  </Card>
               )}
               {wish?.hasVideo && (
                  <div className="mt-8">
                     <p className={`mb-4 ${theme.secondary}`}>
                        But wait... there is one more surprise!
                     </p>
                     <PrimaryButton
                        onClick={() => {
                           setClueIndex(0);
                           setError('');
                           setStage('clues');
                        }}
                     >
                        Discover the final surprise
                        <ArrowRight className="h-4 w-4" />
                     </PrimaryButton>
                  </div>
               )}
               {!wish?.hasVideo && (
                  <div className="mt-8">
                     <div className="text-4xl">🎉</div>
                     <p className={`mt-3 ${theme.accent}`}>
                        Hope your day is filled with happiness!
                     </p>
                  </div>
               )}
            </section>
         )}
         {/* PIN CLUES */}
         {stage === 'clues' && (
            <section className="mx-auto w-full max-w-xl text-center">
               <WandSparkles className={`mx-auto h-12 w-12 ${theme.accent}`} />
               <p className={`mt-5 text-sm uppercase tracking-widest ${theme.accent}`}>
                  Chapter three
               </p>
               <h2 className={`mt-2 text-3xl sm:text-4xl ${theme.heading}`}>
                  A little mystery awaits...
               </h2>
               <p className={`mt-3 ${theme.secondary}`}>
                  Solve these clues to unlock your final surprise.
               </p>
               {clues.length > 0 ? (
                  <Card className="mt-8">
                     <div className="text-4xl">🔐</div>
                     <p className={`mt-5 text-xs uppercase tracking-widest ${theme.accent}`}>
                        Clue {clueIndex + 1} of {clues.length}
                     </p>
                     <div className="mt-5 flex justify-center gap-2">
                        {clues.map((_, index) => (
                           <div
                              key={index}
                              className={`h-2 w-10 rounded-full ${
                                 index <= clueIndex ? theme.button : 'bg-white/20'
                              }`}
                           />
                        ))}
                     </div>
                     <p className="mt-7 text-xl font-semibold leading-relaxed sm:text-2xl">
                        {clues[clueIndex]}
                     </p>
                     <div className="mt-8">
                        <PrimaryButton onClick={nextClue}>
                           {clueIndex === clues.length - 1 ? 'Enter your PIN' : 'Next clue'}
                           <ChevronRight className="h-4 w-4" />
                        </PrimaryButton>
                     </div>
                  </Card>
               ) : (
                  <Card className="mt-8">
                     <p>No PIN clues are available for this story.</p>
                     <PrimaryButton onClick={() => setStage('pin')}>
                        Continue to PIN
                     </PrimaryButton>
                  </Card>
               )}
            </section>
         )}
         {/* PIN */}
         {stage === 'pin' && (
            <section className="mx-auto w-full max-w-md text-center">
               <div className="mb-7">
                  <Lock className={`mx-auto h-14 w-14 ${theme.accent}`} />
                  <p className={`mt-5 text-sm uppercase tracking-widest ${theme.accent}`}>
                     Almost there
                  </p>
                  <h2 className={`mt-2 text-3xl ${theme.heading}`}>
                     Unlock your final surprise
                  </h2>
                  <p className={`mt-3 ${theme.secondary}`}>
                     Enter the four-digit PIN to reveal your special video.
                  </p>
               </div>
               <Card>
                  <form onSubmit={unlockVideo}>
                     <div className="mb-5 text-4xl">🔒</div>
                     <input
                        type="password"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={4}
                        value={pin}
                        onChange={event =>
                           setPin(event.target.value.replace(/\D/g, '').slice(0, 4))
                        }
                        placeholder="••••" aria-label="Enter your four-digit PIN"
                        className="w-full rounded-2xl border border-white/30 bg-black/30 px-5 py-5 text-center text-4xl tracking-[0.7em] text-white outline-none transition focus:border-white"
                     />
                     {error && (
                        <p className="mt-4 text-sm text-red-200 font-semibold">{error}</p>
                     )}
                     <div className="mt-6">
                        <PrimaryButton
                           type="submit"
                           disabled={loadingVideo}
                        >
                           <Unlock className="h-4 w-4" />
                           {loadingVideo ? 'Checking PIN...' : 'Unlock my video'}
                        </PrimaryButton>
                     </div>
                  </form>
               </Card>
            </section>
         )}
         {/* FINAL VIDEO */}
         {stage === 'video' && (
            <section className="mx-auto w-full max-w-4xl text-center">
               <div className="mb-8">
                  <Sparkles className={`mx-auto h-14 w-14 ${theme.accent}`} />
                  <p className={`mt-5 text-sm uppercase tracking-widest ${theme.accent}`}>
                     The final chapter
                  </p>
                  <h1 className={`mt-3 text-4xl sm:text-6xl ${theme.heading}`}>
                     Your final surprise!
                  </h1>
                  <p className={`mt-3 ${theme.secondary}`}>
                     Made with love, just for you.
                  </p>
               </div>
               <Card>
                  <div className="mb-5 flex items-center justify-center gap-2">
                     <Play className={`h-5 w-5 ${theme.accent}`} />
                     <span className={theme.secondary}>A special memory</span>
                  </div>
                  <video
                     src={videoUrl}
                     controls
                     autoPlay
                     playsInline
                     className="max-h-[70vh] w-full rounded-2xl bg-black shadow-2xl"
                  />
                  <p className={`mt-6 text-xl ${theme.secondary}`}>
                     Sending love to {wish?.recipientName}! ❤️
                  </p>
                  <div className="mt-5 text-3xl">💖 🎉 ✨</div>
               </Card>
            </section>
         )}
      </PageShell>
   );
}
