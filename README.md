# Squeezy.Media OS

**A professional automotive videography assistant for the full production pipeline.**

Live at → [squeezymedia-os.netlify.app](https://squeezymedia-os.netlify.app)

---

## Overview

Squeezy.Media OS is a rule-based production tool built for automotive videographers. It covers every phase of a shoot — from planning shots before you leave the house, to tracking progress on set, to structuring your edit in post. No external APIs, no subscriptions, no AI costs. All logic is hardcoded from real cinematography knowledge.

The app runs entirely in the browser. All data is stored in `localStorage` — nothing leaves your device.

---

## Features

### 01 — Pre-Production
Configure your shoot and generate a complete shot package in one click.

- **Inputs:** Car make & model, shoot location, lighting condition, shoot mood, shoot duration
- **Shot List** — Generated from a weighted scoring system across 32 shot templates (Hero, Detail, Driving, Cinematic Sequences), ranked by lighting + mood priority. Duration controls how many shots are included (8 for 1h → 30+ for a full day). Each shot card shows angle, lens recommendation, camera movement, and a pro tip.
- **Color Grade Recommendation** — 25 handcrafted LUT recommendations covering every lighting × mood combination. Each includes shadow direction, midtone treatment, highlight approach, and 3 reference films or ad campaigns.
- **Mood Palette** — 5 hand-picked hex color swatches per combination (25 palettes total), displayed as large color blocks with names and a continuous strip.

### 02 — Production (On-Set)
Your shot list becomes an interactive checklist on shoot day.

- Check off shots as you capture them
- Add per-shot field notes (auto-saved to localStorage)
- Filter by All / Completed / Remaining
- Progress bar with live shot counter
- Mark All Complete shortcut
- Pulls directly from Pre-Production data — no re-entry needed

### 03 — Post-Production
Generate a complete edit package from your footage parameters.

- **Edit Structure** — A visual timeline broken into sections (Cold Open, Build, Climax, Outro, etc.) with per-section cut pace, footage type, slow-motion flag, and music energy level. Adapts to delivered video length (15s → 5min+) and platform rules (e.g. Instagram = hook in 2s, YouTube = 30s hook).
- **Color Grade Guide** — Section-by-section grading instructions (shadows, midtones, highlights, LUT aesthetic note) based on the mood from Pre-Production or a manually selected color mood.
- **Export Specs** — Platform-specific codec, resolution, bitrate, frame rate, color space, audio spec, and container — hardcoded per platform (YouTube, Instagram Reel, Client Delivery, Commercial, Short Film).
- **Caption Templates** — 3 pre-written captions per platform in three tones (Hype, Storytelling, Minimal), with placeholders auto-filled from Pre-Production data (car model, location, brand). One-click copy.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 19 + TypeScript |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS v4 |
| Routing | React Router v7 |
| Icons | Lucide React |
| State | React Context + localStorage |
| Hosting | Netlify |

No backend. No database. No API keys. No paid services.

---

## Project Structure

```
src/
├── components/
│   ├── Layout/
│   │   ├── Navbar.tsx              # Top nav with wordmark + reset button
│   │   └── PageWrapper.tsx         # Page title + container
│   ├── PreProduction/
│   │   ├── PreProductionForm.tsx
│   │   ├── ShotList.tsx
│   │   ├── ColorGradeCard.tsx
│   │   └── MoodPalette.tsx
│   ├── Production/
│   │   ├── ShotCard.tsx            # Checkable shot with notes
│   │   └── ProgressBar.tsx
│   ├── PostProduction/
│   │   ├── PostProductionForm.tsx
│   │   ├── Timeline.tsx            # Visual edit structure
│   │   ├── GradeGuide.tsx
│   │   ├── ExportSpecs.tsx
│   │   └── CaptionCard.tsx
│   └── UI/
│       └── index.tsx               # Button, Card, Input, Select, Badge, Skeleton, Toast
├── context/
│   └── ProjectContext.tsx          # Global state + localStorage sync + reset
├── data/
│   ├── shotTemplates.ts            # 32 shot templates + scoring engine
│   ├── colorGrades.ts              # 25 lighting × mood grade recommendations
│   ├── moodPalettes.ts             # 25 hex color palettes
│   ├── exportSpecs.ts              # 5 platform export specs
│   ├── captionTemplates.ts         # 15 caption templates (3 tones × 5 platforms)
│   └── editStructures.ts           # Edit pacing + post color grade logic
├── pages/
│   ├── PreProductionPage.tsx
│   ├── ProductionPage.tsx
│   └── PostProductionPage.tsx
├── App.tsx
└── main.tsx
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Requires Node 18+.

---

## How the Logic Works

### Shot Generation
Each of the 32 shot templates has an ID. Two priority lists exist — one ranked by lighting condition, one by mood. When you submit the Pre-Production form, every template gets a combined score (`lighting_rank + mood_rank`). The lowest-scoring shots (best match) are selected up to the duration limit.

### Color Grade Lookup
A flat lookup table maps every `mood × lighting` combination (5 moods × 5 lighting = 25 keys) to a `ColorGradeRec` object. The same pattern applies to mood palettes.

### Edit Structure
The `generateEditStructure` function selects a section template based on delivered video length (short / medium / long), then overlays platform-specific hook rules and music mood pacing notes.

### Persistence
All form submissions and shot statuses are written to `localStorage` under four keys. The **Reset** button in the top-right navbar clears all keys and resets React state — a two-click confirm pattern prevents accidental data loss.

---

## Design

- Dark theme only — matte black backgrounds, amber/gold accents, warm cream text
- Cinematic aesthetic — high-end automotive brand meets Vercel dashboard
- Skeleton loading screens with staggered fade-slide-up animations on result generation
- Fully mobile responsive

---

## License

MIT
