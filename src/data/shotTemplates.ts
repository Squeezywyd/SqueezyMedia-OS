export type LightingCondition = 'Golden Hour' | 'Midday' | 'Overcast' | 'Night' | 'Studio';
export type ShootMood = 'Cinematic' | 'Raw & Aggressive' | 'Clean & Minimal' | 'Lifestyle' | 'Editorial';
export type ShootDuration = '1h' | '2h' | 'Half Day' | 'Full Day';

export interface ShotTemplate {
  id: string;
  category: 'Hero' | 'Detail' | 'Driving' | 'Cinematic Sequence';
  name: string;
  angle: string;
  lens: string;
  movement: string;
  tip: string;
  tags: string[];
}

const heroShots: ShotTemplate[] = [
  {
    id: 'hero-1',
    category: 'Hero',
    name: 'Three-Quarter Front',
    angle: '3/4 front, eye-level',
    lens: '85mm f/2.8',
    movement: 'Static / subtle push in',
    tip: 'Park car at 45° to golden light. Use a reflector to fill shadow side.',
    tags: ['all'],
  },
  {
    id: 'hero-2',
    category: 'Hero',
    name: 'Low Wide Stance',
    angle: 'Ultra-low, front-center',
    lens: '16–24mm f/2.8',
    movement: 'Static — lock off tripod',
    tip: 'Get the lens at hood height. Shows wheel arch dominance and road presence.',
    tags: ['all'],
  },
  {
    id: 'hero-3',
    category: 'Hero',
    name: 'Rim Light Silhouette',
    angle: 'Side profile, backlit',
    lens: '200mm f/2.8',
    movement: 'Static, compressed perspective',
    tip: 'Expose for the backlight. Let the car go dark — the rim defines the shape.',
    tags: ['Golden Hour', 'Night'],
  },
  {
    id: 'hero-4',
    category: 'Hero',
    name: 'Lens Flare Hero',
    angle: 'Low 3/4 front, sun in frame',
    lens: '24mm vintage/uncoated',
    movement: 'Slow dolly forward',
    tip: 'Shoot directly into golden sun. Uncoated vintage lenses produce organic flares.',
    tags: ['Golden Hour'],
  },
  {
    id: 'hero-5',
    category: 'Hero',
    name: 'Overhead Drone Pull-Back',
    angle: 'Directly above, pulling back',
    lens: 'Drone wide (equivalent 24mm)',
    movement: 'Ascend while pulling back',
    tip: 'Start tight on the roof badge, pull back to reveal full car and environment.',
    tags: ['all'],
  },
  {
    id: 'hero-6',
    category: 'Hero',
    name: 'Studio Key Light',
    angle: 'Dead center, symmetrical',
    lens: '50mm f/4',
    movement: 'Dolly slow push in',
    tip: 'Hard key at 45° off-axis. No fill. Let shadows define the body panels.',
    tags: ['Studio'],
  },
  {
    id: 'hero-7',
    category: 'Hero',
    name: 'Wet Road Reflection',
    angle: 'Low, looking across wet pavement',
    lens: '35mm f/2',
    movement: 'Static or slow lateral slide',
    tip: 'Pour water or shoot after rain. Reflection doubles the visual impact.',
    tags: ['Night', 'Overcast'],
  },
  {
    id: 'hero-8',
    category: 'Hero',
    name: 'Environmental Context Wide',
    angle: 'Wide establishing, car in scene',
    lens: '16mm f/5.6',
    movement: 'Slow reveal — start on environment',
    tip: 'Let the location tell the story first. Cut to car on music beat.',
    tags: ['Lifestyle', 'Editorial'],
  },
];

const detailShots: ShotTemplate[] = [
  {
    id: 'detail-1',
    category: 'Detail',
    name: 'Wheel & Caliper Close-Up',
    angle: 'Low, raking across wheel face',
    lens: '100mm macro f/2.8',
    movement: 'Static or 1cm micro slide',
    tip: 'Shoot at f/2.8 to separate spokes from caliper. Caliper in focus, rim rim falls off.',
    tags: ['all'],
  },
  {
    id: 'detail-2',
    category: 'Detail',
    name: 'Badge & Emblem',
    angle: 'Direct, flat-on or slight angle',
    lens: '100mm macro f/4',
    movement: 'Static',
    tip: 'Clean badge thoroughly. Polarizer removes reflections. One catch light only.',
    tags: ['all'],
  },
  {
    id: 'detail-3',
    category: 'Detail',
    name: 'Side Intake / Air Vent',
    angle: 'Raking side light across vent',
    lens: '85mm f/2.8',
    movement: 'Slow lateral reveal',
    tip: 'Hard side light reveals depth and texture. Overcast kills this shot.',
    tags: ['Golden Hour', 'Studio', 'Midday'],
  },
  {
    id: 'detail-4',
    category: 'Detail',
    name: 'Interior Dashboard',
    angle: 'Driver POV, slightly elevated',
    lens: '24mm f/2.8',
    movement: 'Static',
    tip: 'Turn on interior lighting. Balance with exterior ambient. Shoot in RAW.',
    tags: ['all'],
  },
  {
    id: 'detail-5',
    category: 'Detail',
    name: 'Exhaust Tip',
    angle: 'Low rear, raking light',
    lens: '85mm f/2',
    movement: 'Static or slow reveal slide',
    tip: 'Run engine briefly to warm exhaust — creates micro heat shimmer in frame.',
    tags: ['Raw & Aggressive', 'Cinematic'],
  },
  {
    id: 'detail-6',
    category: 'Detail',
    name: 'Headlight Architecture',
    angle: 'Close, 3/4 front, slightly above',
    lens: '100mm macro f/4',
    movement: 'Micro dolly reveal',
    tip: 'Modern LED units have intricate structure. Shoot with headlights ON for light sculpture.',
    tags: ['Night', 'all'],
  },
  {
    id: 'detail-7',
    category: 'Detail',
    name: 'Body Panel Paint Raking',
    angle: 'Side, extremely low raking angle',
    lens: '200mm f/2.8',
    movement: 'Static — tripod locked',
    tip: 'Hard light at extreme raking angle shows every panel curve. Reveals the sculpt.',
    tags: ['Studio', 'Midday'],
  },
  {
    id: 'detail-8',
    category: 'Detail',
    name: 'Steering Wheel & Logo',
    angle: 'Direct, slightly below center',
    lens: '50mm f/2',
    movement: 'Static',
    tip: 'Set wheel straight. Include dashboard reflections deliberately for depth.',
    tags: ['all'],
  },
];

const drivingShots: ShotTemplate[] = [
  {
    id: 'driving-1',
    category: 'Driving',
    name: 'Low Tracking Side Profile',
    angle: 'Side, car-height, parallel track',
    lens: '70mm f/4',
    movement: 'Match-speed tracking — car static in frame',
    tip: '60–80 fps for slow-mo pull. 24fps for raw tracking. Keep car in lower third.',
    tags: ['all'],
  },
  {
    id: 'driving-2',
    category: 'Driving',
    name: 'Front Three-Quarter Chase',
    angle: '3/4 front, slightly elevated',
    lens: '50mm f/4',
    movement: 'Chase vehicle — maintain distance',
    tip: 'Slight side angle shows both headlights AND side profile. Most flattering driving angle.',
    tags: ['all'],
  },
  {
    id: 'driving-3',
    category: 'Driving',
    name: 'Wheel & Road Macro',
    angle: 'Ultra-low, looking at front wheel',
    lens: '35mm f/2.8 (pole or rig mount)',
    movement: 'Mounted to car, moving',
    tip: 'Use camera rig mounted to door. Asphalt texture in foreground adds speed sensation.',
    tags: ['Raw & Aggressive', 'Cinematic'],
  },
  {
    id: 'driving-4',
    category: 'Driving',
    name: 'POV Driver Hands',
    angle: 'Dashboard POV, steering wheel foreground',
    lens: '24mm f/2.8',
    movement: 'Mounted inside — shows road ahead',
    tip: 'Mount camera low on dashboard. Road rushing toward lens creates visceral speed.',
    tags: ['Raw & Aggressive', 'Lifestyle'],
  },
  {
    id: 'driving-5',
    category: 'Driving',
    name: 'Drone Orbit at Speed',
    angle: 'Above and behind, orbital',
    lens: 'Drone wide',
    movement: 'Orbit as car corners',
    tip: 'Match orbit speed to car. Let the environment spiral around the car.',
    tags: ['all'],
  },
  {
    id: 'driving-6',
    category: 'Driving',
    name: 'Rear Exhaust Chase',
    angle: 'Rear, low, slightly off-center',
    lens: '85mm f/2.8',
    movement: 'Chase vehicle — rear perspective',
    tip: 'Shoot wide open. Exhaust note in frame adds anticipation. Works best at dusk.',
    tags: ['Raw & Aggressive', 'Cinematic'],
  },
  {
    id: 'driving-7',
    category: 'Driving',
    name: 'Corner Entry Wide',
    angle: 'Wide static — car enters and exits frame',
    lens: '24mm f/5.6',
    movement: 'Camera static — car moves through',
    tip: 'Lock off camera on corner. Let the car blow through frame. Quick-cut edit.',
    tags: ['Raw & Aggressive'],
  },
  {
    id: 'driving-8',
    category: 'Driving',
    name: 'Golden Dust Trailing',
    angle: 'Low rear 3/4',
    lens: '200mm f/2.8',
    movement: 'Static — car drives away into light',
    tip: 'Time this at golden hour on a dusty road. Backlit dust creates cinematic haze.',
    tags: ['Golden Hour', 'Cinematic', 'Lifestyle'],
  },
];

const cinematicSequences: ShotTemplate[] = [
  {
    id: 'seq-1',
    category: 'Cinematic Sequence',
    name: 'Sunrise Reveal',
    angle: 'Start tight on dark silhouette, widen as light rises',
    lens: '24mm → 50mm sequence',
    movement: 'Slow dolly back + zoom out (contraZoom)',
    tip: 'Scout location at sunset the day before. Arrive 30 min pre-sunrise. One chance.',
    tags: ['Golden Hour', 'Cinematic'],
  },
  {
    id: 'seq-2',
    category: 'Cinematic Sequence',
    name: 'Night Neon District Pass',
    angle: 'Side profile, urban neon background',
    lens: '85mm f/1.8',
    movement: 'Car moves — camera static on tripod',
    tip: 'Shoot at 1/50 shutter for motion blur in background. Car sharpness, city blurs.',
    tags: ['Night'],
  },
  {
    id: 'seq-3',
    category: 'Cinematic Sequence',
    name: 'Road to Nowhere',
    angle: 'Dead center behind car, road vanishing to horizon',
    lens: '35mm f/2.8',
    movement: 'Chase — maintain fixed distance',
    tip: 'Shoot on empty rural road. Symmetry of vanishing point elevates any car.',
    tags: ['Cinematic', 'Lifestyle', 'Editorial'],
  },
  {
    id: 'seq-4',
    category: 'Cinematic Sequence',
    name: 'Tyre Smoke Sequence',
    angle: 'Low wide + close detail in sequence',
    lens: '24mm wide + 85mm detail',
    movement: 'Static wide, then close tracking in smoke',
    tip: 'Shoot 120fps for slow-mo smoke. Edit: wide establishing → tire detail → enveloped.',
    tags: ['Raw & Aggressive'],
  },
  {
    id: 'seq-5',
    category: 'Cinematic Sequence',
    name: 'Mountain Switchback Drone Sequence',
    angle: 'Overhead → reveal → orbit — drone',
    lens: 'Drone',
    movement: 'Start overhead, pull back over ridge revealing mountain road',
    tip: 'Pre-plan GPS waypoints. Shoot at 4K 60fps for flexibility. Best at golden hour.',
    tags: ['Golden Hour', 'Lifestyle', 'Editorial'],
  },
  {
    id: 'seq-6',
    category: 'Cinematic Sequence',
    name: 'Studio Reveal Walk-Around',
    angle: '360° orbit, eye-level, tight to car',
    lens: '50mm f/4',
    movement: 'Smooth 360° orbit on slider/dolly rig',
    tip: 'Studio only. Controlled lighting allows perfect 360. Paint one panel at a time.',
    tags: ['Studio', 'Clean & Minimal', 'Editorial'],
  },
  {
    id: 'seq-7',
    category: 'Cinematic Sequence',
    name: 'Overcast Motion Blur Pass',
    angle: 'Side, panning shot',
    lens: '85mm f/5.6',
    movement: 'Panning — follow car with slow shutter',
    tip: '1/30s shutter for aggressive blur. Car body sharp, background streaked. Moody.',
    tags: ['Overcast'],
  },
  {
    id: 'seq-8',
    category: 'Cinematic Sequence',
    name: 'Hypercar Approach',
    angle: 'Dead center front — car approaches camera',
    lens: '200mm f/2.8 (safety distance)',
    movement: 'Static — car drives at camera, stops 3m out',
    tip: 'Compressed telephoto makes car feel massive approaching. Final frame = tight grill.',
    tags: ['Cinematic', 'Raw & Aggressive', 'Editorial'],
  },
];

const DURATION_COUNT: Record<ShootDuration, number> = {
  '1h': 8,
  '2h': 14,
  'Half Day': 22,
  'Full Day': 32,
};

const LIGHTING_PRIORITY: Record<LightingCondition, string[]> = {
  'Golden Hour': ['hero-4', 'hero-3', 'seq-1', 'driving-8', 'hero-1', 'hero-2', 'detail-1', 'detail-2', 'seq-5', 'driving-1', 'driving-2', 'seq-3', 'detail-6', 'hero-5', 'detail-3', 'driving-5', 'detail-4', 'detail-5', 'driving-3', 'driving-4', 'seq-2', 'detail-7', 'driving-6', 'seq-4', 'driving-7', 'detail-8', 'seq-7', 'seq-6', 'seq-8', 'hero-6', 'hero-7', 'hero-8'],
  'Night': ['hero-7', 'hero-3', 'seq-2', 'detail-6', 'hero-1', 'hero-2', 'driving-1', 'driving-2', 'detail-1', 'detail-2', 'detail-4', 'detail-8', 'driving-5', 'seq-3', 'driving-6', 'driving-8', 'seq-8', 'detail-3', 'detail-5', 'hero-4', 'hero-5', 'detail-7', 'driving-3', 'driving-4', 'driving-7', 'seq-1', 'seq-4', 'seq-5', 'seq-6', 'seq-7', 'hero-6', 'hero-8'],
  'Overcast': ['seq-7', 'hero-2', 'hero-1', 'driving-1', 'driving-2', 'seq-3', 'detail-1', 'detail-2', 'hero-7', 'detail-4', 'detail-8', 'driving-5', 'hero-5', 'seq-8', 'detail-6', 'driving-3', 'driving-4', 'driving-6', 'seq-2', 'detail-5', 'hero-3', 'driving-7', 'seq-4', 'seq-1', 'hero-4', 'detail-3', 'detail-7', 'seq-5', 'seq-6', 'hero-6', 'hero-7', 'hero-8'],
  'Midday': ['detail-7', 'detail-3', 'hero-2', 'hero-1', 'driving-1', 'driving-2', 'detail-1', 'detail-2', 'hero-5', 'driving-5', 'seq-3', 'seq-8', 'detail-4', 'detail-8', 'driving-3', 'driving-4', 'driving-6', 'hero-4', 'seq-4', 'driving-7', 'detail-5', 'seq-2', 'seq-5', 'hero-3', 'seq-7', 'detail-6', 'hero-6', 'seq-6', 'seq-1', 'hero-7', 'hero-8', 'driving-8'],
  'Studio': ['hero-6', 'seq-6', 'detail-7', 'detail-2', 'detail-1', 'detail-3', 'detail-6', 'detail-8', 'hero-1', 'hero-2', 'detail-4', 'detail-5', 'seq-8', 'hero-3', 'hero-4', 'driving-1', 'driving-2', 'seq-3', 'hero-5', 'driving-3', 'driving-4', 'driving-5', 'driving-6', 'driving-7', 'driving-8', 'seq-1', 'seq-2', 'seq-4', 'seq-5', 'seq-7', 'hero-7', 'hero-8'],
};

const MOOD_PRIORITY: Record<ShootMood, string[]> = {
  'Raw & Aggressive': ['seq-4', 'driving-7', 'driving-3', 'driving-4', 'detail-5', 'seq-8', 'driving-6', 'hero-2', 'driving-1', 'driving-2', 'detail-1', 'hero-1', 'detail-6', 'seq-2', 'detail-2', 'driving-5', 'hero-3', 'detail-3', 'detail-4', 'seq-3', 'driving-8', 'seq-7', 'hero-4', 'detail-7', 'detail-8', 'hero-5', 'seq-1', 'seq-5', 'seq-6', 'hero-6', 'hero-7', 'hero-8'],
  'Cinematic': ['seq-1', 'seq-8', 'hero-3', 'hero-4', 'seq-3', 'driving-8', 'detail-5', 'driving-6', 'hero-1', 'hero-2', 'driving-1', 'driving-2', 'detail-1', 'detail-2', 'seq-2', 'driving-5', 'seq-5', 'detail-6', 'detail-3', 'hero-5', 'driving-3', 'driving-4', 'detail-4', 'detail-7', 'detail-8', 'driving-7', 'seq-4', 'seq-6', 'seq-7', 'hero-6', 'hero-7', 'hero-8'],
  'Clean & Minimal': ['hero-1', 'hero-2', 'detail-2', 'detail-1', 'seq-6', 'detail-7', 'detail-8', 'detail-4', 'hero-6', 'detail-6', 'detail-3', 'hero-5', 'seq-3', 'driving-1', 'driving-2', 'seq-8', 'driving-5', 'hero-3', 'detail-5', 'driving-3', 'driving-4', 'seq-5', 'seq-2', 'seq-7', 'driving-6', 'driving-7', 'driving-8', 'seq-1', 'seq-4', 'hero-4', 'hero-7', 'hero-8'],
  'Lifestyle': ['hero-8', 'driving-4', 'seq-3', 'seq-5', 'driving-8', 'detail-4', 'detail-8', 'driving-2', 'hero-1', 'hero-5', 'driving-1', 'driving-5', 'detail-2', 'detail-6', 'seq-1', 'hero-2', 'detail-1', 'detail-3', 'driving-3', 'hero-3', 'seq-2', 'seq-6', 'seq-7', 'driving-6', 'driving-7', 'detail-5', 'detail-7', 'seq-4', 'seq-8', 'hero-4', 'hero-6', 'hero-7'],
  'Editorial': ['seq-5', 'hero-8', 'seq-3', 'hero-1', 'detail-2', 'detail-7', 'seq-6', 'seq-8', 'hero-2', 'detail-1', 'detail-6', 'hero-5', 'driving-1', 'driving-2', 'detail-3', 'detail-4', 'detail-8', 'seq-1', 'driving-5', 'hero-3', 'seq-2', 'seq-7', 'driving-3', 'driving-4', 'driving-6', 'driving-7', 'driving-8', 'seq-4', 'detail-5', 'hero-4', 'hero-6', 'hero-7'],
};

const ALL_SHOTS: ShotTemplate[] = [...heroShots, ...detailShots, ...drivingShots, ...cinematicSequences];

export function generateShotList(
  lighting: LightingCondition,
  mood: ShootMood,
  duration: ShootDuration
): ShotTemplate[] {
  const count = DURATION_COUNT[duration];
  const lightingIds = LIGHTING_PRIORITY[lighting];
  const moodIds = MOOD_PRIORITY[mood];

  const scored = ALL_SHOTS.map((shot) => {
    const li = lightingIds.indexOf(shot.id);
    const mi = moodIds.indexOf(shot.id);
    const lScore = li === -1 ? 999 : li;
    const mScore = mi === -1 ? 999 : mi;
    return { shot, score: lScore + mScore };
  });

  scored.sort((a, b) => a.score - b.score);
  return scored.slice(0, count).map((s) => s.shot);
}
