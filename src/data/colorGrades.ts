import type { LightingCondition, ShootMood } from './shotTemplates';

export interface ColorGradeRec {
  lutName: string;
  shadowDirection: string;
  midtoneTreatment: string;
  highlightApproach: string;
  references: string[];
  description: string;
}

type GradeKey = `${ShootMood}__${LightingCondition}`;

const grades: Record<string, ColorGradeRec> = {
  'Cinematic__Golden Hour': {
    lutName: 'Warm Blockbuster',
    shadowDirection: 'Lift blacks to deep brown, push shadows teal-green',
    midtoneTreatment: 'Warm orange-amber shift, reduce saturation 15%',
    highlightApproach: 'Creamy golden highlights, roll off harshly above 90 IRE',
    references: ['Mad Max: Fury Road', 'Drive (2011)', 'Ford v Ferrari'],
    description: 'Classic cinematic warmth. Teal shadows against golden highlights creates the Hollywood blockbuster contrast that reads as premium on any screen.',
  },
  'Cinematic__Midday': {
    lutName: 'Bleach Bypass',
    shadowDirection: 'Keep blacks dense, slight cool push in deepest shadows',
    midtoneTreatment: 'Desaturated mids, slight silver/grey cast, contrast boost',
    highlightApproach: 'Blown-back whites with halation feel, reduce chroma in highlights',
    references: ['Heat (1995)', 'Collateral', 'No Country for Old Men'],
    description: 'Harsh midday becomes intentional. Bleach bypass desaturation makes the intense light look gritty and purposeful rather than overexposed.',
  },
  'Cinematic__Overcast': {
    lutName: 'Nordic Steel',
    shadowDirection: 'Blue-grey shadows, lifted to prevent crushing',
    midtoneTreatment: 'Muted, desaturated mids with slight teal cast',
    highlightApproach: 'Soft roll-off whites, no clipping, natural diffuse',
    references: ['Arrival (2016)', 'Blade Runner 2049 (overcast scenes)', 'Logan'],
    description: 'Overcast diffuse light is a gift for muted, introspective grades. Steel-blue tones make the car feel powerful and isolated.',
  },
  'Cinematic__Night': {
    lutName: 'Blue Hour Drama',
    shadowDirection: 'Deep blue-black shadows, crushed below 10 IRE',
    midtoneTreatment: 'Teal-blue mids, high contrast, pull green channel down',
    highlightApproach: 'Warm orange practical lights as contrast to cool base',
    references: ['Collateral (night scenes)', 'Drive (2011)', 'Nightcrawler'],
    description: 'Night cinematography lives in the contrast between cold ambient and warm practicals. Orange-teal split creates instant cinematic nighttime.',
  },
  'Cinematic__Studio': {
    lutName: 'Perfect Chrome',
    shadowDirection: 'Clean neutral blacks, no color cast in shadows',
    midtoneTreatment: 'Slightly warm mids, controlled skin-tone area saturation',
    highlightApproach: 'Specular highlights clipped intentionally — shows studio reflections',
    references: ['BMW launch films', 'Audi A8 reveal spots', 'Mercedes S-Class campaigns'],
    description: 'Studio demands perfection. Clean, neutral grade lets the car\'s paint and reflections carry the color story. No distracting casts.',
  },

  'Raw & Aggressive__Golden Hour': {
    lutName: 'Fury Road Orange',
    shadowDirection: 'Crushed blacks with amber push, no detail in shadows',
    midtoneTreatment: 'High contrast, orange-red shift, push saturation to 140%',
    highlightApproach: 'Blown highlights accepted — creates aggressive overexposed look',
    references: ['Mad Max: Fury Road', 'Baby Driver', 'Fast & Furious chase sequences'],
    description: 'Raw aggression amplified by golden light. Crush the shadows, blow the highlights, oversaturate everything. Feels like the car is about to explode off screen.',
  },
  'Raw & Aggressive__Midday': {
    lutName: 'Asphalt Burn',
    shadowDirection: 'Black crush — zero shadow detail, pure black below 15 IRE',
    midtoneTreatment: 'Harsh contrast S-curve, slight yellow-green push in mids',
    highlightApproach: 'Accept highlight clipping — harsh midday sun reads as aggressive',
    references: ['Need for Speed (2014)', 'Senna documentary', 'Gymkhana series'],
    description: 'Midday harshness becomes the weapon. Aggressive contrast and crush make the car look violent on a sun-baked track or road.',
  },
  'Raw & Aggressive__Overcast': {
    lutName: 'Grey Machine',
    shadowDirection: 'Blue-black shadows, high contrast despite flat source light',
    midtoneTreatment: 'Desaturated grey-green mids, almost monochromatic',
    highlightApproach: 'Diffuse highlights with soft contrast boost in post',
    references: ['Gran Turismo (2023)', 'Rush (2013)', 'Le Mans \'66'],
    description: 'Overcast stripped of color becomes mechanical. Monochromatic aggression — grey machine, grey sky, raw purpose.',
  },
  'Raw & Aggressive__Night': {
    lutName: 'Dark Chrome',
    shadowDirection: 'Crushed blacks, cold steel tone in deep shadows',
    midtoneTreatment: 'Cold blue-grey mids, pull warmth aggressively',
    highlightApproach: 'Hard metallic highlights — street lights become tungsten swords',
    references: ['Nightcrawler', 'Collateral', 'Drive night sequences'],
    description: 'Night is where raw aggression peaks. Cold, metallic, merciless. Zero warmth except practical light sources cut through like blades.',
  },
  'Raw & Aggressive__Studio': {
    lutName: 'Hard Industrial',
    shadowDirection: 'Pure black shadows, maximum contrast, no fill',
    midtoneTreatment: 'Cold neutral mids, slight blue push, high clarity',
    highlightApproach: 'Specular highlights fully blown — chrome elements clip intentionally',
    references: ['Lamborghini brand films', 'McLaren technical videos', 'Senna doc studio footage'],
    description: 'Studio lighting at maximum contrast — zero fill, hard key only. The car looks like a weapon being displayed, not a product being sold.',
  },

  'Clean & Minimal__Golden Hour': {
    lutName: 'Warm Cream',
    shadowDirection: 'Lifted, warm brown shadows — never below 20 IRE',
    midtoneTreatment: 'Subtle warm shift, reduce saturation 20%, clean skin tones',
    highlightApproach: 'Creamy smooth roll-off, protect highlights at all costs',
    references: ['Apple product films', 'Porsche lifestyle spots', 'Volvo campaigns'],
    description: 'Restraint is the luxury here. Warm but controlled — the grade serves the car without announcing itself. Sophisticated understatement.',
  },
  'Clean & Minimal__Midday': {
    lutName: 'Neutral Clarity',
    shadowDirection: 'Clean neutral blacks, slight warmth in shadows',
    midtoneTreatment: 'True neutral mids — no color push, reduce saturation 10%',
    highlightApproach: 'Protected highlights, smooth roll-off, pure whites',
    references: ['Tesla product shots', 'Mercedes-Benz EV films', 'BMW i-series campaigns'],
    description: 'Minimal grade for minimal aesthetic. Color neutrality lets the car\'s own color speak. No artistic interference — just clarity.',
  },
  'Clean & Minimal__Overcast': {
    lutName: 'Diffuse White',
    shadowDirection: 'Lifted grey shadows, near-monochromatic feel',
    midtoneTreatment: 'Clean, slightly cool mids, very low saturation overall',
    highlightApproach: 'Soft highlights, no clipping, matte finish feel',
    references: ['Apple keynote vehicle segments', 'Lucid Motors films', 'Lexus brand spots'],
    description: 'Overcast diffuse light plus minimal grade creates a near-catalogue look. Pure, clean, clinical. Works perfectly for EVs and premium sedans.',
  },
  'Clean & Minimal__Night': {
    lutName: 'Midnight Clean',
    shadowDirection: 'Slightly lifted blacks — 5-10 IRE — clean grey shadows',
    midtoneTreatment: 'Cool muted mids, very low saturation',
    highlightApproach: 'Protect practical light warmth, everything else cool',
    references: ['Porsche night spots', 'BMW Connected Drive films', 'Audi night campaigns'],
    description: 'Night but restrained. Lifted blacks prevent murkiness. Minimal color lets headlights and architecture carry visual interest.',
  },
  'Clean & Minimal__Studio': {
    lutName: 'Pure Product',
    shadowDirection: 'Clean neutral blacks or slightly lifted for soft feel',
    midtoneTreatment: 'Perfectly neutral mids, no cast, reference-calibrated',
    highlightApproach: 'Protected smooth highlights, pure whites, no bloom',
    references: ['Rolls-Royce Bespoke films', 'Bentley studio shots', 'Ferrari official imagery'],
    description: 'Studio perfection. Pure, uncolored grade. The car sits in controlled space and its own design carries the entire visual weight.',
  },

  'Lifestyle__Golden Hour': {
    lutName: 'Analogue Summer',
    shadowDirection: 'Warm lifted shadows, hint of orange film look',
    midtoneTreatment: 'Warm mids, add grain at 15%, push towards Kodak Portra feel',
    highlightApproach: 'Halation around light sources, warm blown highlights',
    references: ['Top Gear travel specials', 'Petrolicious films', 'The Grand Tour road trips'],
    description: 'Film-inspired warmth for lifestyle. Grain, halation, lifted blacks — feels like a memory of a perfect drive rather than a commercial.',
  },
  'Lifestyle__Midday': {
    lutName: 'Road Trip Bright',
    shadowDirection: 'Warm lifted blacks, no crushing',
    midtoneTreatment: 'Bright, high-energy mids, slight saturation boost',
    highlightApproach: 'Bright airy highlights — feels like summer sun',
    references: ['Car and Driver lifestyle features', 'MotorTrend road tests', 'Subaru campaigns'],
    description: 'Bright and alive. High-energy grade that matches the freedom of a midday drive. Open, optimistic, adventurous.',
  },
  'Lifestyle__Overcast': {
    lutName: 'Moody Road',
    shadowDirection: 'Cool lifted shadows with slight blue cast',
    midtoneTreatment: 'Muted, moody mids with slight desaturation',
    highlightApproach: 'Soft diffuse highlights, slightly green in foliage',
    references: ['Road & Track photo essays', 'Long-form automotive travel films', 'British countryside shoots'],
    description: 'Overcast for lifestyle creates introspective mood. The drive becomes a journey, not just a performance display.',
  },
  'Lifestyle__Night': {
    lutName: 'City Wanderer',
    shadowDirection: 'Warm lifted shadows — streetlights as fill',
    midtoneTreatment: 'Warm amber mids from tungsten sources',
    highlightApproach: 'Let city lights bloom naturally — no clipping correction',
    references: ['Petrolicious night features', 'Jay Leno\'s Garage city drives', 'Urban drift films'],
    description: 'Night city as playground. Warm tungsten, bloom, lifted — the city wraps around the car like a companion on the journey.',
  },
  'Lifestyle__Studio': {
    lutName: 'Lifestyle Clean',
    shadowDirection: 'Warm neutral shadows, slight lift for approachability',
    midtoneTreatment: 'Slightly warm mids, natural color, +5% saturation',
    highlightApproach: 'Clean bright highlights, airy feel',
    references: ['Car influencer studio setups', 'Automotive Instagram editorial', 'Brand ambassador films'],
    description: 'Studio lifestyle grade — approachable and warm rather than cold and technical. Feels like a real person\'s car, not a museum piece.',
  },

  'Editorial__Golden Hour': {
    lutName: 'Magazine Gold',
    shadowDirection: 'Deep teal shadows with golden edge lighting',
    midtoneTreatment: 'Contrast split — cool mids against warm highlights',
    highlightApproach: 'Maximum golden highlights — push beyond natural',
    references: ['Car Magazine spreads', 'Top Gear Magazine', 'Automobile Magazine cover shots'],
    description: 'Print-inspired split toning. The car looks like it was shot for a luxury magazine cover — teal and gold, controlled contrast, publication-ready.',
  },
  'Editorial__Midday': {
    lutName: 'Contrast Editorial',
    shadowDirection: 'Deep rich shadows, slight cool push',
    midtoneTreatment: 'High contrast mids, slight desaturation for print look',
    highlightApproach: 'Protected but bright highlights, slight rollback from peak',
    references: ['Evo Magazine', 'EVO performance car photography', 'Road & Track print'],
    description: 'High contrast editorial look. Punchy and precise — midday harshness channeled into publication-ready contrast.',
  },
  'Editorial__Overcast': {
    lutName: 'Flat Art',
    shadowDirection: 'Low-contrast cool shadows, slightly lifted',
    midtoneTreatment: 'Flat contrast, muted and artistic, reduce saturation 30%',
    highlightApproach: 'Low key highlights, keep detail in everything',
    references: ['Architectural Digest car features', 'Wallpaper* automotive', 'Robb Report automotive'],
    description: 'Overcast as art direction. Flat, low-contrast grade feels intentional and sophisticated — the editorial photographer\'s choice, not a weather limitation.',
  },
  'Editorial__Night': {
    lutName: 'Night Ink',
    shadowDirection: 'Near-pure black in deepest areas, slight cold push',
    midtoneTreatment: 'High contrast cool mids, selective desaturation',
    highlightApproach: 'Warm practical sources contrast sharply with cold ambient',
    references: ['Esquire automotive features', 'GQ car features', 'Bloomberg Pursuits automotive'],
    description: 'Night editorial is about precision and drama. The car becomes an object in darkness — warm light sources are surgical, everything else recedes.',
  },
  'Editorial__Studio': {
    lutName: 'Catalogue Perfection',
    shadowDirection: 'Clean neutral blacks, perfect exposure across shadow range',
    midtoneTreatment: 'Balanced mids, slight warmth, reference color',
    highlightApproach: 'Textbook highlight roll-off — specular to diffuse in 10 IRE steps',
    references: ['Porsche catalogue photography', 'Ferrari official brochures', 'Rolls-Royce bespoke presentations'],
    description: 'The definitive catalogue grade. Nothing artistic, nothing experimental — just perfect reproduction of the car\'s actual color and form for publication.',
  },
};

export function getColorGrade(mood: ShootMood, lighting: LightingCondition): ColorGradeRec {
  const key: GradeKey = `${mood}__${lighting}`;
  return grades[key] ?? grades['Cinematic__Golden Hour'];
}
