import { Check, Camera, Move, Crosshair } from 'lucide-react';
import { Badge } from '../UI';
import { useProject } from '../../context/ProjectContext';
import type { ShotTemplate } from '../../data/shotTemplates';

const CATEGORY_COLORS: Record<string, 'amber' | 'blue' | 'green' | 'neutral'> = {
  'Hero': 'amber',
  'Detail': 'blue',
  'Driving': 'green',
  'Cinematic Sequence': 'neutral',
};

interface Props {
  shot: ShotTemplate;
  index: number;
}

export function ShotCard({ shot, index }: Props) {
  const { shotStatuses, updateShotStatus } = useProject();
  const status = shotStatuses[shot.id] ?? { completed: false, notes: '' };

  const toggleComplete = () => {
    updateShotStatus(shot.id, { completed: !status.completed });
  };

  return (
    <div className={`animate-fade-slide-up stagger-${Math.min(index + 1, 8)} bg-[#0d0d0d] border rounded-lg p-5 transition-all duration-300 ${
      status.completed ? 'border-amber-800/30 bg-amber-950/10' : 'border-[#1e1e1e] hover:border-[#2a2a2a]'
    }`}>
      <div className="flex items-start gap-3">
        <button
          onClick={toggleComplete}
          className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded border transition-all duration-200 flex items-center justify-center cursor-pointer ${
            status.completed ? 'bg-amber-600 border-amber-600' : 'border-[#333] hover:border-amber-700'
          }`}
        >
          {status.completed && <Check size={11} className="text-black" strokeWidth={3} />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[#333]">{String(index + 1).padStart(2, '0')}</span>
              <h3 className={`text-sm font-semibold transition-colors ${status.completed ? 'text-[#555] line-through' : 'text-[#f0ece4]'}`}>
                {shot.name}
              </h3>
            </div>
            <Badge variant={CATEGORY_COLORS[shot.category]}>{shot.category}</Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
            <div className="flex items-center gap-1.5">
              <Crosshair size={11} className="text-[#444]" />
              <span className="text-xs text-[#666]">{shot.angle}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Camera size={11} className="text-[#444]" />
              <span className="text-xs text-[#666]">{shot.lens}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Move size={11} className="text-[#444]" />
              <span className="text-xs text-[#666]">{shot.movement}</span>
            </div>
          </div>

          <textarea
            value={status.notes}
            onChange={(e) => updateShotStatus(shot.id, { notes: e.target.value })}
            placeholder="Add on-set notes..."
            rows={1}
            className="w-full bg-[#0a0a0a] border border-[#1a1a1a] rounded px-3 py-2 text-xs text-[#8a8a8a] placeholder-[#2a2a2a] focus:outline-none focus:border-[#2a2a2a] resize-none transition-colors"
          />
        </div>
      </div>
    </div>
  );
}
