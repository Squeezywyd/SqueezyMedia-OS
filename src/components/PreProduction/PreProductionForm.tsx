import { useState } from 'react';
import { Wand2 } from 'lucide-react';
import { Button, Input, Select, Card } from '../UI';
import { useProject } from '../../context/ProjectContext';
import { generateShotList, type LightingCondition, type ShootMood, type ShootDuration } from '../../data/shotTemplates';
import { getColorGrade } from '../../data/colorGrades';
import { getMoodPalette } from '../../data/moodPalettes';
import type { PreProductionData } from '../../context/ProjectContext';

const LIGHTING_OPTIONS = [
  { value: 'Golden Hour', label: 'Golden Hour' },
  { value: 'Midday', label: 'Midday' },
  { value: 'Overcast', label: 'Overcast' },
  { value: 'Night', label: 'Night' },
  { value: 'Studio', label: 'Studio' },
];

const MOOD_OPTIONS = [
  { value: 'Cinematic', label: 'Cinematic' },
  { value: 'Raw & Aggressive', label: 'Raw & Aggressive' },
  { value: 'Clean & Minimal', label: 'Clean & Minimal' },
  { value: 'Lifestyle', label: 'Lifestyle' },
  { value: 'Editorial', label: 'Editorial' },
];

const DURATION_OPTIONS = [
  { value: '1h', label: '1 Hour' },
  { value: '2h', label: '2 Hours' },
  { value: 'Half Day', label: 'Half Day' },
  { value: 'Full Day', label: 'Full Day' },
];

interface Props {
  onGenerate: () => void;
  initialData: PreProductionData | null;
}

export function PreProductionForm({ onGenerate, initialData }: Props) {
  const { setPreProduction, setPreProductionOutput } = useProject();

  const [form, setForm] = useState({
    carMake: initialData?.carMake ?? '',
    carModel: initialData?.carModel ?? '',
    location: initialData?.location ?? '',
    lighting: (initialData?.lighting ?? 'Golden Hour') as LightingCondition,
    mood: (initialData?.mood ?? 'Cinematic') as ShootMood,
    duration: (initialData?.duration ?? '2h') as ShootDuration,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pre: PreProductionData = {
      carMake: form.carMake,
      carModel: form.carModel,
      location: form.location,
      lighting: form.lighting,
      mood: form.mood,
      duration: form.duration,
    };
    setPreProduction(pre);
    setPreProductionOutput({
      shotList: generateShotList(form.lighting, form.mood, form.duration),
      colorGrade: getColorGrade(form.mood, form.lighting),
      palette: getMoodPalette(form.mood, form.lighting),
    });
    onGenerate();
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Car Make"
            id="carMake"
            placeholder="e.g. Porsche"
            value={form.carMake}
            onChange={(e) => setForm((f) => ({ ...f, carMake: e.target.value }))}
          />
          <Input
            label="Car Model"
            id="carModel"
            placeholder="e.g. 911 GT3 RS"
            value={form.carModel}
            onChange={(e) => setForm((f) => ({ ...f, carModel: e.target.value }))}
          />
        </div>

        <Input
          label="Shoot Location"
          id="location"
          placeholder="e.g. Pacific Coast Highway, California"
          value={form.location}
          onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Select
            label="Lighting Condition"
            id="lighting"
            options={LIGHTING_OPTIONS}
            value={form.lighting}
            onChange={(e) => setForm((f) => ({ ...f, lighting: e.target.value as LightingCondition }))}
          />
          <Select
            label="Shoot Style / Mood"
            id="mood"
            options={MOOD_OPTIONS}
            value={form.mood}
            onChange={(e) => setForm((f) => ({ ...f, mood: e.target.value as ShootMood }))}
          />
          <Select
            label="Shoot Duration"
            id="duration"
            options={DURATION_OPTIONS}
            value={form.duration}
            onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value as ShootDuration }))}
          />
        </div>

        <div className="pt-2">
          <Button type="submit" size="lg" className="w-full sm:w-auto">
            <Wand2 size={16} />
            Generate Shot Package
          </Button>
        </div>
      </form>
    </Card>
  );
}
