# DHIVYA'S MAGICAL UNIVERSE — A Birthday Surprise Made With Love

An interactive, cinematic 3D & Framer Motion birthday surprise website crafted for **Dhivya** (**8 December 2026**).

## Tech Stack
- **React 18 + Vite**
- **Framer Motion** & **GSAP (`ScrollTrigger`)** for cinematic motion & transitions
- **Three.js / `@react-three/fiber` / `@react-three/drei`** for the interactive 3D three-tier birthday cake and 3D mystery gift box (with graceful CSS/SVG fallback if WebGL is unavailable)
- **Lucide React** for iconography
- **Web Audio API** synthesizer + optional custom MP3 support

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Personalizing Photos, Music & Memories

1. **Personal Photos & Video (`public/images/`)**:
   - Place your photos as `memory-1.jpg` through `memory-6.jpg` inside `public/images/` (read-only in the live site once set).
   - Optionally add `memory-video.mp4` inside `public/images/` for the Video Memory Reel modal.

2. **Timeline Memories (`src/data/memories.js`)**:
   - Edit `INITIAL_TIMELINE_MEMORIES` and `INITIAL_GALLERY_ITEMS` directly in `src/data/memories.js` (read-only in the live site).

3. **Slide & Gift Password (`0812`)**:
   - The secret PIN for slide gates and the Mystery Gift padlock is `0812` (`SECRET_BIRTHDAY_PIN` in `src/data/birthdayMessages.js`).

4. **Custom Music & Sound Effects (Optional)**:
   - Drop `bg-music.mp3` into `public/music/` to override the built-in dreamy music-box synthesizer.
   - Drop `portal.mp3`, `candle.mp3`, `celebration.mp3`, or `gift.mp3` into `public/sounds/` to override individual sound effects.

## Production Build & Deployment

```bash
npm run build
```

This outputs the production bundle to `dist/`. You can deploy `dist/` seamlessly to:
- **Vercel**: Run `npx vercel --prod` or connect your GitHub repository (Framework Preset: `Vite`, Build Command: `npm run build`, Output Directory: `dist`).
- **Netlify**: Drag and drop the `dist/` folder in Netlify Drop or connect your Git repository (`npm run build`, publish `dist`).
