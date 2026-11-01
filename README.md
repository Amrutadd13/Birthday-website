# 🎁 WishVault - Private & Magical Birthday Experience Platform

> Create bespoke birthday surprises with curated themes, heartfelt photo albums, and video reels — locked with secret PIN passcodes and auto-destruct timers for guaranteed privacy.

---

## 🌟 What We Built For You

- **Frontend (`/frontend`)**:
  - Built with **React 18 + Tailwind CSS + Lucide Icons + Canvas Confetti**.
  - **Landing Page**:
    - **Hero Section**: High-impact celebratory design with interactive confetti cannon.
    - **Security Architecture**: 6 core pillars explaining PIN protection, auto-destruction, anti-scraping, zero search indexing, and zero AI training.
    - **Interactive Playground (Live Simulator)**: Lets creators test entering names, picking themes, locking with a PIN, unlocking with sound chimes, and launching confetti.
    - **6 Curated Cinematic Themes**:
      - 🌌 *Midnight Galaxy* (Cosmic wonder, star dust particles)
      - 🎈 *Pastel Confetti Party* (Classic joyful balloons & party vibes)
      - 🎞️ *Vintage Polaroid Reel* (Nostalgic film tapes & handwriting)
      - 👑 *Obsidian & Gold Royale* (Sophisticated black-tie elegance)
      - 🌸 *Enchanted Sakura Blossom* (Falling cherry petals & tranquility)
      - 🕹️ *Cyber Arcade Rave* (Electric retro-synth beats)
    - **How It Works**: 4-step clear visual roadmap.
    - **Security Comparison**: Side-by-side comparison with social media & public cloud drives.
    - **Interactive Create Modal**: Multi-step wizard to create birthday surprises, upload memories, customize privacy settings, and generate a secret shareable link.
    - **Safety Pledge Modal**: Full digital privacy pledge.
    - **Security FAQ Accordion**: Addresses every common privacy question.

- **Backend (`/backend`)**:
  - Built with **Java Spring Boot 3 + Spring Security + Spring Data JPA**.
  - Features AES-256 media encryption, BCrypt passcode hashing, unguessable 128-bit tokens, and an hourly scheduled cron job that permanently wipes expired files from disk.

---

## 🚀 How to Run the Website Right Now (Beginner Guide)

### 1. Running the React Frontend Landing Page

1. Open a terminal in the `frontend` folder:
   ```bash
   cd frontend
   npm run dev
   ```
2. Open your browser at:
   `http://localhost:3000` (or `http://localhost:5173`)

You will see the fully functional, animated landing page with live interactive simulation, theme switcher, and creation wizard!

---

### 2. Running the Java Spring Boot Backend (When Ready)

1. Make sure you have **Java 17+** installed:
   ```powershell
   winget install EclipseAdoptium.Temurin.17.JDK
   ```
2. Open a terminal in the `backend` folder:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
   *(Or open `backend` in IntelliJ IDEA / VS Code and click Run on `WishVaultApplication.java`)*
3. Backend starts at `http://localhost:8080`.

---

## 🛡️ How Media Privacy & Anti-Misuse Are Guaranteed

1. **Passcode Gatekeeping**: Photos and videos are invisible until the recipient enters the correct 4-digit PIN.
2. **Unguessable Tokens**: Links use high-entropy random hashes (e.g. `wishvault.app/wish/maya-92b7-e1...`) that cannot be found by URL guessing.
3. **Total Search Engine Immunity**: All pages and endpoints serve `X-Robots-Tag: noindex, nofollow, noarchive` so Google never indexes private memories.
4. **Permanent Ephemeral Purge**: Media automatically self-destructs after 24 hours, 7 days, or 30 days. No backup copies remain.
5. **Anti-Scraping Guards**: Protection against right-click saving and unauthorized hotlinking.
6. **Zero AI Training Guarantee**: User media is never parsed or sold.
