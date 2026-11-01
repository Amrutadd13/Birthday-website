export const THEME_CATEGORIES = [
  { id: 'general', name: '✨ Classic & Dreamy', description: 'Curated aesthetic vibes, pastel blossoms, and vintage reels' },
  { id: 'fandom', name: '🎬 Movies, Fandoms & Cartoons', description: 'Harry Potter, Marvel, Stranger Things, Disney & anime magic' }
];

export const THEMES = [
  // ==================== 1. GENERAL / AESTHETIC THEMES ====================
  {
    id: 'sakura',
    category: 'general',
    name: 'Enchanted Sakura & Lavender',
    tagline: 'Floating cherry petals with soft lavender starlight',
    badge: 'Dreamy & Elegant 🌸',
    gradient: 'from-[#1a0b2e] via-[#2d114d] to-[#160626]',
    borderGlow: 'border-pink-400/40 shadow-pink-500/20',
    accentColor: '#f472b6',
    previewBadge: 'Tranquil Serenade',
    icon: 'Heart',
    previewHeadline: 'A Garden of Love Just For You 🌸',
    sampleNote: 'May your year bloom with gentle joy, laughter, and endless peaceful moments.',
    features: ['Drifting 3D petal physics', 'Soft glowing lanterns', 'Calming harp & wind chimes']
  },
  {
    id: 'galaxy',
    category: 'general',
    name: 'Midnight Starlight Galaxy',
    tagline: 'Cosmic constellations & dreamy celestial glowing clouds',
    badge: 'Most Loved ✨',
    gradient: 'from-[#0e0720] via-[#1a0f3c] to-[#250d3a]',
    borderGlow: 'border-purple-400/40 shadow-purple-500/20',
    accentColor: '#c084fc',
    previewBadge: 'Cosmic Ambient',
    icon: 'Sparkles',
    previewHeadline: 'Written In The Stars For You 🌟',
    sampleNote: 'May your new year shine as brightly as the northern lights. Tap to unlock your memories...',
    features: ['Floating star dust particles', 'Constellation photo reveals', 'Dreamy celestial chimes']
  },
  {
    id: 'scrapbook',
    category: 'general',
    name: 'Vintage Polaroid Reel',
    tagline: 'Soft rose tape, polaroid frames & warm handwritten notes',
    badge: 'Nostalgic Keepsake 🎞️',
    gradient: 'from-[#1c0f1c] via-[#2a1329] to-[#150a1b]',
    borderGlow: 'border-rose-400/40 shadow-rose-500/20',
    accentColor: '#fb7185',
    previewBadge: 'Warm Nostalgia',
    icon: 'Film',
    previewHeadline: 'Moments Frozen In Time 📸',
    sampleNote: 'Looking back at our favorite memories, every single second with you is a gift.',
    features: ['Smooth polaroid shake-to-reveal', 'Washi tape & paper textures', 'Lo-fi acoustic melody']
  },
  {
    id: 'festive',
    category: 'general',
    name: 'Pastel Confetti Celebration',
    tagline: 'Playful pink balloons, streamer poppers & cheerful joy',
    badge: 'Sweet & Festive 🎈',
    gradient: 'from-[#240a24] via-[#380e30] to-[#1c0721]',
    borderGlow: 'border-pink-400/40 shadow-pink-500/20',
    accentColor: '#f43f5e',
    previewBadge: 'Energetic & Cheerful',
    icon: 'PartyPopper',
    previewHeadline: 'Pure Sunshine & Celebration! 🎂',
    sampleNote: 'Here is to laughing louder, dreaming bigger, and eating more cake than legally allowed!',
    features: ['Interactive Confetti Blast', 'Floating balloon surprises', 'Uplifting acoustic track']
  },
  {
    id: 'luxury',
    category: 'general',
    name: 'Rose Gold & Royale',
    tagline: 'Black-tie champagne elegance with shimmering rose-gold foil',
    badge: 'Milestone Birthdays 👑',
    gradient: 'from-[#19091f] via-[#2d1235] to-[#14061a]',
    borderGlow: 'border-amber-300/40 shadow-amber-400/20',
    accentColor: '#fcd34d',
    previewBadge: 'Sophisticated Luxury',
    icon: 'Crown',
    previewHeadline: 'Celebrating A True Masterpiece 🥂',
    sampleNote: 'To timeless elegance, wisdom, and the golden adventures waiting on your horizon.',
    features: ['Rose gold particle sparkle', 'Champagne countdown toast', 'Symphonic celebratory crescendo']
  },
  {
    id: 'neon',
    category: 'general',
    name: 'Dreamy Cyber Sunset',
    tagline: 'Electric lavender grids, neon pink balloons & synth joy',
    badge: 'Trendy & Techie 🕹️',
    gradient: 'from-[#0b0826] via-[#1a0f3d] to-[#280c35]',
    borderGlow: 'border-cyan-400/40 shadow-cyan-500/20',
    accentColor: '#38bdf8',
    previewBadge: 'Synthwave Beats',
    icon: 'Zap',
    previewHeadline: 'LEVEL UP! New Birthday High Score 🎮',
    sampleNote: 'You just unlocked another level in the greatest adventure of all. Keep shining!',
    features: ['Retro synthwave soundscape', 'Glowing neon grid lines', 'Pixel heart animations']
  },

  // ==================== 2. POP CULTURE / FANDOM THEMES ====================
  {
    id: 'harrypotter',
    category: 'fandom',
    name: 'Harry Potter & Hogwarts Magic',
    tagline: 'Floating Great Hall candles, wax seals & golden snitch glow',
    badge: 'Wizarding World ⚡',
    gradient: 'from-[#1c0c10] via-[#2a111a] to-[#100609]',
    borderGlow: 'border-amber-400/50 shadow-amber-500/20',
    accentColor: '#fbbf24',
    previewBadge: 'Magical Fantasy',
    icon: 'Sparkles',
    previewHeadline: 'Another Magical Year Unlocked! 🪄',
    sampleNote: 'I solemnly swear that you are one of the most magical souls on this planet. Happy Birthday!',
    features: ['Floating candles & parchment scroll', 'Golden Snitch spark trail', 'Hedwig-style music chime']
  },
  {
    id: 'marvel',
    category: 'fandom',
    name: 'Marvel Superhero Universe',
    tagline: 'Stark holographic HUD, comic book dot bursts & epic hero vibes',
    badge: 'Marvel Fandom 🦸',
    gradient: 'from-[#20090d] via-[#350f16] to-[#120508]',
    borderGlow: 'border-red-500/50 shadow-red-500/25',
    accentColor: '#ef4444',
    previewBadge: 'Heroic Epic',
    icon: 'Zap',
    previewHeadline: 'Earth’s Mightiest Birthday Legend! 💥',
    sampleNote: 'Not all heroes wear capes — some just make the world brighter every day like you do.',
    features: ['Iron Man arc-reactor glow', 'Comic book halftone frames', 'Heroic triumphant fanfare']
  },
  {
    id: 'strangerthings',
    category: 'fandom',
    name: 'Stranger Things (Hawkins 1983)',
    tagline: 'Retro 80s neon, glowing Christmas light letters & synth mystery',
    badge: 'Upside Down 🚲',
    gradient: 'from-[#0b0819] via-[#1a0d24] to-[#1c080d]',
    borderGlow: 'border-rose-500/50 shadow-rose-500/25',
    accentColor: '#f43f5e',
    previewBadge: '80s Retro Mystery',
    icon: 'Film',
    previewHeadline: 'Mornings Are For Coffee & Contemplation 🧇',
    sampleNote: 'Friends don’t lie: you are hands down the coolest human in Hawkins and beyond.',
    features: ['Blinking Christmas fairy lights', '80s analog synth chords', 'Subtle Upside Down spores']
  },
  {
    id: 'disney',
    category: 'fandom',
    name: 'Disney Fairytale & Kingdom',
    tagline: 'Enchanted castle silhouette, pixie dust & storybook animations',
    badge: 'Magical Fairytale 🏰',
    gradient: 'from-[#120a2e] via-[#24104d] to-[#18082e]',
    borderGlow: 'border-pink-300/50 shadow-pink-400/25',
    accentColor: '#f472b6',
    previewBadge: 'Once Upon A Time',
    icon: 'Crown',
    previewHeadline: 'When You Wish Upon A Star... 👑',
    sampleNote: 'May all your dreams come true in this new fairytale chapter of your life.',
    features: ['Pixie dust cursor trails', 'Storybook flip photo reveals', 'Orchestral fairytale lullaby']
  },
  {
    id: 'anime',
    category: 'fandom',
    name: 'Studio Ghibli & Anime Dream',
    tagline: 'Watercolor pastel clouds, whimsical soot sprites & peaceful vibes',
    badge: 'Ghibli Aesthetic 🍃',
    gradient: 'from-[#0d1624] via-[#1b233a] to-[#111928]',
    borderGlow: 'border-emerald-400/40 shadow-emerald-500/20',
    accentColor: '#34d399',
    previewBadge: 'Peaceful Nostalgia',
    icon: 'Heart',
    previewHeadline: 'May Good Spirits Watch Over You 🍃',
    sampleNote: 'Like a gentle breeze over the summer hills, may your days be light, warm, and happy.',
    features: ['Drifting watercolor clouds', 'Floating soot sprite clicks', 'Warm lo-fi piano soundtrack']
  },
  {
    id: 'starwars',
    category: 'fandom',
    name: 'Star Wars Galactic Voyage',
    tagline: 'Hyperspace starfield, dual-suns glow & epic galactic fanfare',
    badge: 'Galactic Empire 🚀',
    gradient: 'from-[#090b14] via-[#101526] to-[#0a0d18]',
    borderGlow: 'border-cyan-400/40 shadow-cyan-500/20',
    accentColor: '#38bdf8',
    previewBadge: 'Space Opera',
    icon: 'Zap',
    previewHeadline: 'May The Force Be With You Always ⚔️',
    sampleNote: 'Across a million galaxies, there is no one quite like you. Have an out-of-this-world birthday!',
    features: ['Hyperspace star trails', 'Lightsaber sound fx on hover', 'Twin suns horizon glow']
  }
];

export const SECURITY_FEATURES = [
  {
    icon: 'Lock',
    title: 'Secret PIN Passcode',
    badge: 'Zero Snooping',
    description: 'Photos and videos stay locked until your loved one enters the 4-digit PIN you chose.',
    highlight: 'Only they can unlock it'
  },
  {
    icon: 'Flame',
    title: 'Auto-Destruct Timer',
    badge: 'Self-Erasing',
    description: 'Set memories to permanently self-erase after 24h, 7 days, or 30 days.',
    highlight: 'Never stays online forever'
  },
  {
    icon: 'EyeOff',
    title: 'Google & Bot Shield',
    badge: '100% Unindexed',
    description: 'Cryptographic unguessable links with strict noindex tags. Zero search engine crawling.',
    highlight: 'Hidden from strangers'
  },
  {
    icon: 'UserCheck',
    title: 'Zero AI Training',
    badge: 'Privacy Pledge',
    description: 'Your personal photos and video greetings are never used to train AI or sold to advertisers.',
    highlight: 'Your media is sacred'
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Pick a Dream Theme',
    description: 'Choose from dreamy lavender aesthetics or popular fandoms like Harry Potter & Marvel.',
    icon: 'Palette'
  },
  {
    step: '02',
    title: 'Add Photos & Videos',
    description: 'Drop in your favorite moments and heartfelt greetings with instant visual previews.',
    icon: 'UploadCloud'
  },
  {
    step: '03',
    title: 'Lock with Secret PIN',
    description: 'Set a private 4-digit code and choose when the surprise self-destructs.',
    icon: 'ShieldCheck'
  },
  {
    step: '04',
    title: 'Share the Magic Link',
    description: 'Send via WhatsApp or text. Watch them enter the PIN and burst with happy tears!',
    icon: 'Send'
  }
];

export const FAQS = [
  {
    q: 'Can anyone else on the internet find or see our photos?',
    a: 'No. Every link uses a randomized 128-bit cryptographic token. It is never indexed by Google, never listed in any public directory, and cannot be accessed without the secret PIN.'
  },
  {
    q: 'How does the secret PIN work?',
    a: 'When you create the wish, you choose a 4-digit PIN (like their birth date). When your loved one opens the link, a beautiful locked screen appears and keeps all media hidden until the PIN is entered.'
  },
  {
    q: 'What happens when the expiry timer ends?',
    a: 'When the timer (24h, 7d, or 30d) reaches zero, all uploaded photos and videos are permanently hard-deleted from our storage servers.'
  },
  {
    q: 'Do you train AI models on our personal videos or photos?',
    a: 'Never. We have a strict zero-monetization and zero-AI training pledge. Your memories remain completely confidential.'
  }
];
