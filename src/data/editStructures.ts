import type { Platform } from './exportSpecs';

export type MusicMood = 'Aggressive' | 'Emotional' | 'Upbeat' | 'Dark & Cinematic' | 'Minimal';
export type FootageDuration = 'Under 1h' | '1-3h' | '3-6h' | 'Full Day';
export type DeliveredLength = '15s' | '30s' | '60s' | '90s' | '3min' | '5min+';

export interface EditSection {
  name: string;
  percentage: number;
  cutPace: string;
  footageType: string;
  slowMotion: boolean;
  musicEnergy: 'Low' | 'Building' | 'Peak' | 'Resolving' | 'Mid';
  colorNote: string;
}

export interface EditStructure {
  sections: EditSection[];
  platformHook: string;
  totalPacing: string;
  editingStyle: string;
}

export interface PostColorGrade {
  section: string;
  shadows: string;
  midtones: string;
  highlights: string;
  lutAesthetic: string;
}

function buildEditStructure(
  platform: Platform,
  deliveredLength: DeliveredLength,
  musicMood: MusicMood
): EditStructure {
  const isShort = deliveredLength === '15s' || deliveredLength === '30s';
  const isMedium = deliveredLength === '60s' || deliveredLength === '90s';

  const hookText: Record<Platform, string> = {
    'YouTube': 'Open with most dramatic shot in first 30 seconds. Front-load value — YouTube viewers decide in 15s.',
    'Instagram Reel': 'Hook MUST land in first 1-2 seconds. No slow build. Open on the most visually striking frame.',
    'Client Delivery': 'Professional cold open — establish car identity clearly within first 5 seconds.',
    'Commercial': 'Brand reveal within first 3 seconds. Hook emotion before showing product.',
    'Short Film': 'Cold open with atmosphere — build world before introducing car. 20-30s cold open acceptable.',
  };

  const pacing: Record<MusicMood, string> = {
    'Aggressive': 'Fast cuts on every beat — 0.5s to 1.5s per shot. Match hard transients. No transitions.',
    'Emotional': 'Long holds — 3-6s per shot. Slow dissolves. Let breathing room carry emotion.',
    'Upbeat': 'Medium cuts on every 2nd beat — 1-2.5s per shot. J-cuts on dialogue/engine sound.',
    'Dark & Cinematic': 'Deliberate pacing — 3-8s per shot. Cuts on mood shifts, not beats. Long tails.',
    'Minimal': 'Very long holds — 5-10s per shot. Near silence guides edit, not music. Cross-fade transitions.',
  };

  if (isShort) {
    return {
      sections: [
        { name: 'Intro Hook', percentage: 25, cutPace: 'Single impactful frame or 2-3 rapid cuts', footageType: 'Most dramatic hero shot or motion', slowMotion: false, musicEnergy: 'Peak', colorNote: 'Immediately grade-forward — no subtle intro' },
        { name: 'Core Sequence', percentage: 55, cutPace: musicMood === 'Aggressive' ? 'Rapid fire — every beat' : '1-2 cuts per second', footageType: 'Best hero, detail, and action shots', slowMotion: musicMood !== 'Aggressive', musicEnergy: 'Peak', colorNote: 'Hold grade consistent — no shifts in short form' },
        { name: 'Logo / End Card', percentage: 20, cutPace: 'Static hold', footageType: 'Beauty hero shot or logo card', slowMotion: false, musicEnergy: 'Resolving', colorNote: 'Slight pullback — clean, quiet close' },
      ],
      platformHook: hookText[platform],
      totalPacing: pacing[musicMood],
      editingStyle: `${musicMood} short-form — aggressive selection, no filler. Every frame earns its place.`,
    };
  }

  if (isMedium) {
    return {
      sections: [
        { name: 'Cold Open', percentage: 10, cutPace: '1-3 shots, long holds', footageType: 'Establishing shot, hero reveal, location context', slowMotion: true, musicEnergy: 'Low', colorNote: 'Start slightly underexposed or desaturated — grade builds with energy' },
        { name: 'Build', percentage: 30, cutPace: musicMood === 'Aggressive' ? 'Accelerating — start slow, hit pace by 30%' : 'Gradual increase in rhythm', footageType: 'Detail shots, medium driving shots, environment coverage', slowMotion: true, musicEnergy: 'Building', colorNote: 'Grade evolves — introduce color temperature shift' },
        { name: 'Climax', percentage: 40, cutPace: musicMood === 'Minimal' ? 'Hold the tension — longer cuts than build' : 'Maximum pace — match energy of music', footageType: 'Dynamic driving, best action, hero returns', slowMotion: musicMood !== 'Aggressive', musicEnergy: 'Peak', colorNote: 'Full grade pushed — most saturated, most contrast' },
        { name: 'Outro', percentage: 20, cutPace: 'Slow down — half the climax pace', footageType: 'Landscape wide shots, static hero, detail beauty shots', slowMotion: true, musicEnergy: 'Resolving', colorNote: 'Grade softens — return toward intro palette for closure' },
      ],
      platformHook: hookText[platform],
      totalPacing: pacing[musicMood],
      editingStyle: `${musicMood} medium-form — structured narrative arc. Intro-build-peak-resolve.`,
    };
  }

  return {
    sections: [
      { name: 'Cold Open', percentage: 8, cutPace: '1-2 long atmospheric shots', footageType: 'Pre-dawn or arrival, wide environmental', slowMotion: false, musicEnergy: 'Low', colorNote: 'Minimal grade — moody, dark, anticipation' },
      { name: 'Character Introduction', percentage: 12, cutPace: 'Slow reveals — 4-6s per shot', footageType: 'Car hero reveals, first driving approaches', slowMotion: true, musicEnergy: 'Building', colorNote: 'Grade eases in — warm up highlights gently' },
      { name: 'Build Sequence', percentage: 25, cutPace: 'Gradually tighten — from 4s to 2s per shot', footageType: 'Detail shots, driving coverage, location exploration', slowMotion: true, musicEnergy: 'Building', colorNote: 'Color temperature shifts — match music key change' },
      { name: 'Climax', percentage: 30, cutPace: musicMood === 'Aggressive' ? 'Full-tilt — 0.5-1s per shot' : '1-2s per shot — maximum energy', footageType: 'Best driving action, sequences, dramatic moments', slowMotion: musicMood === 'Emotional', musicEnergy: 'Peak', colorNote: 'Grade at maximum — full treatment, pushed' },
      { name: 'Wind Down', percentage: 15, cutPace: 'Back to slow — 3-5s per shot', footageType: 'Sunset/atmosphere, beauty static shots', slowMotion: true, musicEnergy: 'Resolving', colorNote: 'Grade releases tension — softer, more cinematic' },
      { name: 'Outro', percentage: 10, cutPace: 'Very slow — 5-8s per shot or hold', footageType: 'Final hero shot, empty road, brand/logo', slowMotion: false, musicEnergy: 'Resolving', colorNote: 'Final grade — quiet, concluded, signature color' },
    ],
    platformHook: hookText[platform],
    totalPacing: pacing[musicMood],
    editingStyle: `${musicMood} long-form — full cinematic narrative. Six-act structure allows complete story arc.`,
  };
}

export function generateEditStructure(
  platform: Platform,
  deliveredLength: DeliveredLength,
  musicMood: MusicMood
): EditStructure {
  return buildEditStructure(platform, deliveredLength, musicMood);
}

export function generatePostColorGrade(colorMood: string): PostColorGrade[] {
  const grades: Record<string, PostColorGrade[]> = {
    'Warm Blockbuster': [
      { section: 'Intro', shadows: 'Lifted warm brown, 15 IRE minimum', midtones: 'Neutral, slight warm push', highlights: 'Protected, clean', lutAesthetic: 'Flat warm base — grade builds in' },
      { section: 'Build', shadows: 'Teal push begins in shadow region', midtones: 'Amber shift — 10° hue rotation', highlights: 'Golden touch begins', lutAesthetic: 'Classic teal-orange split emerging' },
      { section: 'Climax', shadows: 'Full teal-green shadows, lifted 20 IRE', midtones: 'Warm amber dominant', highlights: 'Golden, slightly blown', lutAesthetic: 'Full Warm Blockbuster — cinematic peak' },
      { section: 'Outro', shadows: 'Soften — teal retreats slightly', midtones: 'Warm but reduced contrast', highlights: 'Creamy, protected roll-off', lutAesthetic: 'Resolved warm — cinematic close' },
    ],
    'Dark Chrome': [
      { section: 'Intro', shadows: 'Nearly pure black', midtones: 'Cold neutral', highlights: 'Controlled', lutAesthetic: 'Dark base — ominous entry' },
      { section: 'Build', shadows: 'Steel blue enters shadows', midtones: 'Teal-grey shift', highlights: 'First warm practicals emerge', lutAesthetic: 'Cold vs warm tension building' },
      { section: 'Climax', shadows: 'Crushed black, cold steel', midtones: 'Cold blue-grey dominant', highlights: 'Metallic, hard', lutAesthetic: 'Full Dark Chrome — maximum cold contrast' },
      { section: 'Outro', shadows: 'Retain darkness — no lifting', midtones: 'Slightly neutral shift', highlights: 'Warm practical sources remain', lutAesthetic: 'Cold resolved — one warm note closes' },
    ],
  };

  return grades[colorMood] ?? grades['Warm Blockbuster'];
}
