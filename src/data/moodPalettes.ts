import type { LightingCondition, ShootMood } from './shotTemplates';

export interface ColorSwatch {
  hex: string;
  name: string;
}

export interface MoodPalette {
  name: string;
  description: string;
  swatches: ColorSwatch[];
}

const palettes: Record<string, MoodPalette> = {
  'Cinematic__Golden Hour': {
    name: 'Amber Noir',
    description: 'Warm blockbuster tones — deep shadows, golden midtones, dusty highlights.',
    swatches: [
      { hex: '#C9852A', name: 'Burnt Amber' },
      { hex: '#E8C97A', name: 'Dusty Gold' },
      { hex: '#2C1F10', name: 'Dark Espresso' },
      { hex: '#F5E8C8', name: 'Warm Cream' },
      { hex: '#1A1410', name: 'Matte Black Warm' },
    ],
  },
  'Cinematic__Midday': {
    name: 'Silver Bleach',
    description: 'Desaturated, high-contrast silver tones inspired by bleach bypass film processing.',
    swatches: [
      { hex: '#B8B0A0', name: 'Silver Ash' },
      { hex: '#3A3530', name: 'Dark Mocha' },
      { hex: '#D8D0C0', name: 'Bone White' },
      { hex: '#1C1A18', name: 'Charcoal Black' },
      { hex: '#8A8070', name: 'Warm Stone' },
    ],
  },
  'Cinematic__Overcast': {
    name: 'Nordic Slate',
    description: 'Blue-grey diffuse tones. Cold, introspective, Scandinavian restraint.',
    swatches: [
      { hex: '#5C6878', name: 'Steel Blue' },
      { hex: '#A8B4C0', name: 'Pale Slate' },
      { hex: '#1A2028', name: 'Deep Navy' },
      { hex: '#D0D8E0', name: 'Cloud White' },
      { hex: '#2E3840', name: 'Slate Shadow' },
    ],
  },
  'Cinematic__Night': {
    name: 'Blue Hour',
    description: 'Deep navy shadows, teal ambient, orange warmth cutting through the dark.',
    swatches: [
      { hex: '#0D1A2A', name: 'Midnight Navy' },
      { hex: '#1E4060', name: 'Deep Teal' },
      { hex: '#C85820', name: 'Tungsten Orange' },
      { hex: '#3A6080', name: 'City Blue' },
      { hex: '#080C12', name: 'True Black' },
    ],
  },
  'Cinematic__Studio': {
    name: 'Chrome Neutral',
    description: 'Perfect neutral studio — clean blacks, true whites, no color interference.',
    swatches: [
      { hex: '#C8C0B8', name: 'Chrome Silver' },
      { hex: '#1A1A1A', name: 'Studio Black' },
      { hex: '#E8E0D8', name: 'Soft White' },
      { hex: '#808080', name: 'Mid Grey' },
      { hex: '#383030', name: 'Dark Warm Grey' },
    ],
  },

  'Raw & Aggressive__Golden Hour': {
    name: 'Fury Amber',
    description: 'Crushed blacks, blown ambers, oversaturated orange — raw power at golden hour.',
    swatches: [
      { hex: '#D45010', name: 'Fire Orange' },
      { hex: '#F08030', name: 'Burnt Sienna' },
      { hex: '#0A0805', name: 'Crushed Black' },
      { hex: '#E8A040', name: 'Amber Flare' },
      { hex: '#801808', name: 'Deep Rust' },
    ],
  },
  'Raw & Aggressive__Midday': {
    name: 'Asphalt Heat',
    description: 'High-contrast midday. Yellow sun, black shadow, nothing in between.',
    swatches: [
      { hex: '#0A0A08', name: 'Asphalt Black' },
      { hex: '#C8B840', name: 'Sunbaked Yellow' },
      { hex: '#584830', name: 'Tar Brown' },
      { hex: '#E8D870', name: 'Baked Cream' },
      { hex: '#282010', name: 'Dark Olive' },
    ],
  },
  'Raw & Aggressive__Overcast': {
    name: 'Machine Grey',
    description: 'Monochromatic aggression. All grey, maximum contrast, mechanical purpose.',
    swatches: [
      { hex: '#0D0D0D', name: 'Gunmetal Black' },
      { hex: '#404040', name: 'Engine Grey' },
      { hex: '#808890', name: 'Cold Steel' },
      { hex: '#C0C8D0', name: 'Pale Steel' },
      { hex: '#202828', name: 'Dark Slate' },
    ],
  },
  'Raw & Aggressive__Night': {
    name: 'Dark Chrome',
    description: 'Steel blue shadows, cold mids, metallic highlights cutting through darkness.',
    swatches: [
      { hex: '#080D12', name: 'Void Black' },
      { hex: '#1A2840', name: 'Steel Shadow' },
      { hex: '#5880A0', name: 'Cold Chrome' },
      { hex: '#C0D0E0', name: 'Blade Silver' },
      { hex: '#C88030', name: 'Street Amber' },
    ],
  },
  'Raw & Aggressive__Studio': {
    name: 'Hard Industrial',
    description: 'Pure blacks, cold mids, blown speculars. No softness. Maximum aggression.',
    swatches: [
      { hex: '#050505', name: 'Pure Black' },
      { hex: '#1E2028', name: 'Cold Dark' },
      { hex: '#6878A0', name: 'Cold Blue' },
      { hex: '#E0E8F8', name: 'Blown Specular' },
      { hex: '#383848', name: 'Industrial Slate' },
    ],
  },

  'Clean & Minimal__Golden Hour': {
    name: 'Warm Ivory',
    description: 'Soft warmth, cream tones, lifted shadows. Luxury without showmanship.',
    swatches: [
      { hex: '#E8D8B8', name: 'Warm Ivory' },
      { hex: '#C8A870', name: 'Soft Amber' },
      { hex: '#281E14', name: 'Warm Dark' },
      { hex: '#F8F0E0', name: 'Linen White' },
      { hex: '#806840', name: 'Muted Gold' },
    ],
  },
  'Clean & Minimal__Midday': {
    name: 'Neutral Clarity',
    description: 'Pure neutral tones. No color drama — just clean, honest reproduction.',
    swatches: [
      { hex: '#F0EDE8', name: 'Pure White' },
      { hex: '#181818', name: 'Neutral Black' },
      { hex: '#989090', name: 'Mid Neutral' },
      { hex: '#D8D0C8', name: 'Light Grey' },
      { hex: '#484040', name: 'Dark Neutral' },
    ],
  },
  'Clean & Minimal__Overcast': {
    name: 'Diffuse White',
    description: 'Overcast turned into art. Muted, low contrast, sophisticated restraint.',
    swatches: [
      { hex: '#E8ECF0', name: 'Cloud White' },
      { hex: '#A8B0B8', name: 'Fog Grey' },
      { hex: '#384858', name: 'Mist Blue' },
      { hex: '#181C20', name: 'Dark Fog' },
      { hex: '#687888', name: 'Slate Mist' },
    ],
  },
  'Clean & Minimal__Night': {
    name: 'Midnight Matte',
    description: 'Restrained night palette. Lifted blacks, muted lights, no bloom.',
    swatches: [
      { hex: '#101318', name: 'Lifted Night' },
      { hex: '#2A3040', name: 'Cool Dark' },
      { hex: '#808898', name: 'Night Grey' },
      { hex: '#D0D8E8', name: 'Pale Moon' },
      { hex: '#C09060', name: 'Warm Street' },
    ],
  },
  'Clean & Minimal__Studio': {
    name: 'Pure Product',
    description: 'Studio precision. Perfect neutrals — the car\'s own color is the palette.',
    swatches: [
      { hex: '#F5F5F0', name: 'Pure White' },
      { hex: '#101010', name: 'Studio Black' },
      { hex: '#C0BEB8', name: 'Neutral Silver' },
      { hex: '#787070', name: 'Mid Grey' },
      { hex: '#383530', name: 'Warm Dark Grey' },
    ],
  },

  'Lifestyle__Golden Hour': {
    name: 'Analogue Summer',
    description: 'Film-inspired warmth. Portra tones, lifted shadows, organic grain palette.',
    swatches: [
      { hex: '#D89850', name: 'Portra Amber' },
      { hex: '#E8C080', name: 'Film Cream' },
      { hex: '#3C2810', name: 'Shadow Brown' },
      { hex: '#F0E0C0', name: 'Bleached Linen' },
      { hex: '#985820', name: 'Russet Gold' },
    ],
  },
  'Lifestyle__Midday': {
    name: 'Road Trip Bright',
    description: 'High-energy, open skies, summer road vibes. Bright and adventurous.',
    swatches: [
      { hex: '#4888D8', name: 'Sky Blue' },
      { hex: '#F0D050', name: 'Sun Yellow' },
      { hex: '#E8E0D0', name: 'Dust White' },
      { hex: '#382810', name: 'Earth Dark' },
      { hex: '#80B040', name: 'Road Green' },
    ],
  },
  'Lifestyle__Overcast': {
    name: 'Moody Road',
    description: 'Contemplative road tones. Cool, muted, green-grey for outdoor exploration.',
    swatches: [
      { hex: '#4A5848', name: 'Forest Shadow' },
      { hex: '#8898A0', name: 'Overcast Blue' },
      { hex: '#C8D0C8', name: 'Pale Moss' },
      { hex: '#1C2018', name: 'Dark Forest' },
      { hex: '#A0A888', name: 'Muted Sage' },
    ],
  },
  'Lifestyle__Night': {
    name: 'City Wanderer',
    description: 'Warm tungsten city nights. Orange streetlamps, blue shadows, urban glow.',
    swatches: [
      { hex: '#D87830', name: 'Tungsten Street' },
      { hex: '#1A1008', name: 'Night Road' },
      { hex: '#F0A050', name: 'Neon Warm' },
      { hex: '#182038', name: 'City Shadow' },
      { hex: '#C85820', name: 'Signal Orange' },
    ],
  },
  'Lifestyle__Studio': {
    name: 'Lifestyle Clean',
    description: 'Warm, approachable studio tones. Human, not clinical.',
    swatches: [
      { hex: '#E0D8C8', name: 'Warm Paper' },
      { hex: '#C8A870', name: 'Amber Tone' },
      { hex: '#201810', name: 'Rich Dark' },
      { hex: '#F0E8D8', name: 'Soft Linen' },
      { hex: '#907850', name: 'Caramel' },
    ],
  },

  'Editorial__Golden Hour': {
    name: 'Magazine Gold',
    description: 'Teal-orange split grade for editorial drama. Print-ready contrast.',
    swatches: [
      { hex: '#C88020', name: 'Editorial Gold' },
      { hex: '#1A4048', name: 'Editorial Teal' },
      { hex: '#F0C850', name: 'Highlight Amber' },
      { hex: '#0A1418', name: 'Deep Editorial' },
      { hex: '#406870', name: 'Muted Teal' },
    ],
  },
  'Editorial__Midday': {
    name: 'Contrast Press',
    description: 'High-contrast midday for editorial impact. Punchy, precise, authoritative.',
    swatches: [
      { hex: '#0A0A0A', name: 'Print Black' },
      { hex: '#E8E0D0', name: 'Paper White' },
      { hex: '#5A5050', name: 'Press Grey' },
      { hex: '#B8B0A0', name: 'Warm Silver' },
      { hex: '#303028', name: 'Dark Ink' },
    ],
  },
  'Editorial__Overcast': {
    name: 'Art Direction Flat',
    description: 'Intentionally flat and muted. Wallpaper* magazine aesthetic.',
    swatches: [
      { hex: '#B0B8C0', name: 'Flat Silver' },
      { hex: '#D8DDE0', name: 'Pale Sky' },
      { hex: '#383C40', name: 'Moody Dark' },
      { hex: '#808890', name: 'Mid Slate' },
      { hex: '#1C2028', name: 'Deep Slate' },
    ],
  },
  'Editorial__Night': {
    name: 'Night Ink',
    description: 'Inky blacks, surgical warmth from practical lights. GQ automotive aesthetic.',
    swatches: [
      { hex: '#080808', name: 'Ink Black' },
      { hex: '#C06020', name: 'Surgical Amber' },
      { hex: '#1E1C18', name: 'Dark Ink' },
      { hex: '#484030', name: 'Warm Shadow' },
      { hex: '#E0B870', name: 'Warm Highlight' },
    ],
  },
  'Editorial__Studio': {
    name: 'Catalogue Perfect',
    description: 'Reference-standard studio. Rolls-Royce brochure color accuracy.',
    swatches: [
      { hex: '#F8F8F5', name: 'Catalogue White' },
      { hex: '#0D0D0D', name: 'Catalogue Black' },
      { hex: '#C8C5C0', name: 'Silver Reference' },
      { hex: '#686460', name: 'Grey Reference' },
      { hex: '#302E2C', name: 'Shadow Reference' },
    ],
  },
};

export function getMoodPalette(mood: ShootMood, lighting: LightingCondition): MoodPalette {
  const key = `${mood}__${lighting}`;
  return palettes[key] ?? palettes['Cinematic__Golden Hour'];
}
