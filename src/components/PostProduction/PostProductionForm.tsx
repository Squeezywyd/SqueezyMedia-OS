import { useState } from 'react';
import { Wand2 } from 'lucide-react';
import { Button, Select, Card } from '../UI';
import { useProject } from '../../context/ProjectContext';
import type { PostProductionData } from '../../context/ProjectContext';
import type { Platform } from '../../data/exportSpecs';
import type { MusicMood, FootageDuration, DeliveredLength } from '../../data/editStructures';

const FOOTAGE_OPTIONS = [
  { value: 'Under 1h', label: 'Under 1 Hour' },
  { value: '1-3h', label: '1–3 Hours' },
  { value: '3-6h', label: '3–6 Hours' },
  { value: 'Full Day', label: 'Full Day' },
];

const LENGTH_OPTIONS = [
  { value: '15s', label: '15 Seconds' },
  { value: '30s', label: '30 Seconds' },
  { value: '60s', label: '60 Seconds' },
  { value: '90s', label: '90 Seconds' },
  { value: '3min', label: '3 Minutes' },
  { value: '5min+', label: '5 Minutes+' },
];

const PLATFORM_OPTIONS = [
  { value: 'YouTube', label: 'YouTube' },
  { value: 'Instagram Reel', label: 'Instagram Reel' },
  { value: 'Client Delivery', label: 'Client Delivery' },
  { value: 'Commercial', label: 'Commercial' },
  { value: 'Short Film', label: 'Short Film' },
];

const MUSIC_OPTIONS = [
  { value: 'Aggressive', label: 'Aggressive' },
  { value: 'Emotional', label: 'Emotional' },
  { value: 'Upbeat', label: 'Upbeat' },
  { value: 'Dark & Cinematic', label: 'Dark & Cinematic' },
  { value: 'Minimal', label: 'Minimal' },
];

const COLOR_MOOD_OPTIONS = [
  { value: 'Warm Blockbuster', label: 'Warm Blockbuster' },
  { value: 'Dark Chrome', label: 'Dark Chrome' },
  { value: 'Nordic Steel', label: 'Nordic Steel' },
  { value: 'Blue Hour Drama', label: 'Blue Hour Drama' },
  { value: 'Fury Road Orange', label: 'Fury Road Orange' },
  { value: 'Machine Grey', label: 'Machine Grey' },
  { value: 'Magazine Gold', label: 'Magazine Gold' },
];

interface Props { onGenerate: () => void; }

export function PostProductionForm({ onGenerate }: Props) {
  const { preProduction, preProductionOutput, setPostProduction } = useProject();

  const autoColorMood = preProductionOutput?.colorGrade.lutName ?? '';

  const [form, setForm] = useState<PostProductionData>({
    footageDuration: 'Under 1h',
    deliveredLength: '60s',
    platform: 'YouTube',
    musicMood: 'Dark & Cinematic',
    colorMood: autoColorMood || 'Warm Blockbuster',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPostProduction(form);
    onGenerate();
  };

  return (
    <Card className="p-6">
      {preProduction && (
        <div className="flex items-center gap-2 mb-5 p-3 bg-amber-950/20 border border-amber-900/20 rounded">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          <p className="text-xs text-amber-300/70">
            Pre-production data detected — {preProduction.carMake} {preProduction.carModel} at {preProduction.location}
          </p>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select label="Footage Duration" id="footageDuration" options={FOOTAGE_OPTIONS} value={form.footageDuration}
            onChange={(e) => setForm((f) => ({ ...f, footageDuration: e.target.value as FootageDuration }))} />
          <Select label="Delivered Video Length" id="deliveredLength" options={LENGTH_OPTIONS} value={form.deliveredLength}
            onChange={(e) => setForm((f) => ({ ...f, deliveredLength: e.target.value as DeliveredLength }))} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Select label="Platform" id="platform" options={PLATFORM_OPTIONS} value={form.platform}
            onChange={(e) => setForm((f) => ({ ...f, platform: e.target.value as Platform }))} />
          <Select label="Music Mood" id="musicMood" options={MUSIC_OPTIONS} value={form.musicMood}
            onChange={(e) => setForm((f) => ({ ...f, musicMood: e.target.value as MusicMood }))} />
          <Select
            label={autoColorMood ? 'Color Mood (auto)' : 'Color Mood'}
            id="colorMood"
            options={autoColorMood
              ? [{ value: autoColorMood, label: `${autoColorMood} ✓` }, ...COLOR_MOOD_OPTIONS.filter(o => o.value !== autoColorMood)]
              : COLOR_MOOD_OPTIONS}
            value={form.colorMood}
            onChange={(e) => setForm((f) => ({ ...f, colorMood: e.target.value }))}
          />
        </div>

        <div className="pt-1">
          <Button type="submit" size="lg" className="w-full sm:w-auto">
            <Wand2 size={16} />
            Generate Edit Package
          </Button>
        </div>
      </form>
    </Card>
  );
}
