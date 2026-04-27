import type { Platform } from './exportSpecs';

export interface CaptionTemplate {
  tone: 'Hype' | 'Storytelling' | 'Minimal';
  text: string;
}

export type CaptionTemplates = Record<Platform, CaptionTemplate[]>;

export const captionTemplates: CaptionTemplates = {
  'YouTube': [
    {
      tone: 'Hype',
      text: `We took the [CAR MODEL] to [LOCATION] — and this happened.\n\n[BRAND] gave us full access and we pushed it to the limit. Shot over a [SHOOT DURATION], every frame captured with intention. This isn't just a car video — it's an experience.\n\n🔔 Subscribe for more cinematic automotive content.\n\n#[CAR MODEL] #AutomotivePhotography #CarVideo #[BRAND] #Cinematic`,
    },
    {
      tone: 'Storytelling',
      text: `Some cars demand to be felt, not just seen. The [CAR MODEL] is one of them.\n\nWe arrived at [LOCATION] before sunrise and stayed until the last light faded. What you're about to watch is the result — every shot planned, every frame deliberate.\n\nThis is the [CAR MODEL]. Shot by [YOUR NAME].\n\n#[BRAND] #[CAR MODEL] #AutomotiveCinematography #CarPhotography`,
    },
    {
      tone: 'Minimal',
      text: `[CAR MODEL]. [LOCATION].\n\nFilmed by [YOUR NAME].\n\n#[BRAND] #[CAR MODEL] #Automotive`,
    },
  ],

  'Instagram Reel': [
    {
      tone: 'Hype',
      text: `[CAR MODEL] × [LOCATION] 🔥\n\nThis machine doesn't ask permission. Shot by [YOUR NAME] | [BRAND]\n\n#[CAR MODEL] #[BRAND] #AutomotiveReel #CarReel #CinematicCars #CarPhotography #Supercar #AutomotiveContent`,
    },
    {
      tone: 'Storytelling',
      text: `We had one hour at [LOCATION] with the [CAR MODEL].\n\nOne hour to capture something worth watching. Here's what happened.\n\n📍 [LOCATION] | 📷 [YOUR NAME]\n\n#[CAR MODEL] #[BRAND] #AutomotiveCinema #CarShoot #GoldenHour #CarContent`,
    },
    {
      tone: 'Minimal',
      text: `[CAR MODEL].\n📍 [LOCATION]\n\n#[BRAND] #[CAR MODEL] #Automotive #Cars`,
    },
  ],

  'Client Delivery': [
    {
      tone: 'Hype',
      text: `Presenting the [CAR MODEL] — captured exclusively for [BRAND].\n\nFilmed at [LOCATION] in partnership with [YOUR NAME]. Every frame engineered for impact.\n\n[BRAND] | [CAR MODEL] | Official Content`,
    },
    {
      tone: 'Storytelling',
      text: `The [CAR MODEL] was built for roads like these.\n\nWe brought it to [LOCATION] to find out why. What followed was [SHOOT DURATION] of pure focus — the result is what you see now.\n\nCreated for [BRAND] by [YOUR NAME].`,
    },
    {
      tone: 'Minimal',
      text: `[CAR MODEL] — [BRAND]\nFilmed at [LOCATION]\nProduced by [YOUR NAME]`,
    },
  ],

  'Commercial': [
    {
      tone: 'Hype',
      text: `THE [CAR MODEL].\n\nDesigned to dominate. Built to perform. Shot at [LOCATION] by [YOUR NAME] for [BRAND].\n\nAvailable now. [BRAND.COM]\n\n#[BRAND] #[CAR MODEL] #CommercialAuto #CarAd`,
    },
    {
      tone: 'Storytelling',
      text: `Performance isn't just what a car does. It's what it makes you feel.\n\nThe [CAR MODEL], filmed at [LOCATION]. A collaboration between [BRAND] and [YOUR NAME].\n\nSome roads deserve a car like this.\n\n#[BRAND] #[CAR MODEL] #Performance`,
    },
    {
      tone: 'Minimal',
      text: `[CAR MODEL].\nThe road is yours.\n\n[BRAND] | [LOCATION]\n\n#[BRAND] #[CAR MODEL]`,
    },
  ],

  'Short Film': [
    {
      tone: 'Hype',
      text: `ONE CAR. ONE ROAD. ONE SHOT.\n\n"[FILM TITLE]" — A short film featuring the [CAR MODEL], shot entirely at [LOCATION].\n\nDirected by [YOUR NAME] | Commissioned by [BRAND]\n\n[BRAND] #[CAR MODEL] #ShortFilm #AutomotiveFilm #CinematicAutomotive`,
    },
    {
      tone: 'Storytelling',
      text: `"[FILM TITLE]"\n\nA short film about a [CAR MODEL] and the road that changed everything.\n\nShot on location at [LOCATION] over [SHOOT DURATION]. No scripts. No second takes. Just the car and the landscape.\n\nDirected by [YOUR NAME] for [BRAND].\n\n#ShortFilm #[BRAND] #[CAR MODEL] #AutomotiveCinema #IndieFilm`,
    },
    {
      tone: 'Minimal',
      text: `"[FILM TITLE]"\n[CAR MODEL] × [LOCATION]\n\nA film by [YOUR NAME] for [BRAND].`,
    },
  ],
};

export function fillCaptionPlaceholders(
  text: string,
  carModel?: string,
  location?: string,
  brand?: string
): string {
  return text
    .replace(/\[CAR MODEL\]/g, carModel || '[CAR MODEL]')
    .replace(/\[LOCATION\]/g, location || '[LOCATION]')
    .replace(/\[BRAND\]/g, brand || '[BRAND]');
}
