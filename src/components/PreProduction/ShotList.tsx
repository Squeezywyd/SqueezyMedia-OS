import { Camera, Move, Crosshair, Lightbulb } from 'lucide-react';
import { Badge, SectionHeader, Skeleton } from '../UI';
import type { ShotTemplate } from '../../data/shotTemplates';

const CATEGORY_COLORS: Record<string, 'amber' | 'blue' | 'green' | 'neutral'> = {
  'Hero': 'amber',
  'Detail': 'blue',
  'Driving': 'green',
  'Cinematic Sequence': 'neutral',
};

interface ShotCardProps { shot: ShotTemplate; index: number; }
function ShotCard({ shot, index }: ShotCardProps) {
  return (
    <div className={`animate-fade-slide-up stagger-${Math.min(index + 1, 8)} bg-[#0d0d0d] border border-[#1e1e1e] rounded-lg p-5 hover:border-[#2a2a2a] transition-colors`}>
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-mono text-[#333] w-5">{String(index + 1).padStart(2, '0')}</span>
          <h3 className="text-sm font-semibold text-[#f0ece4]">{shot.name}</h3>
        </div>
        <Badge variant={CATEGORY_COLORS[shot.category]}>{shot.category}</Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <div className="flex items-start gap-2">
          <Crosshair size={13} className="text-[#555] mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-[10px] text-[#444] uppercase tracking-widest mb-0.5">Angle</p>
            <p className="text-xs text-[#a0a0a0]">{shot.angle}</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Camera size={13} className="text-[#555] mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-[10px] text-[#444] uppercase tracking-widest mb-0.5">Lens</p>
            <p className="text-xs text-[#a0a0a0]">{shot.lens}</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Move size={13} className="text-[#555] mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-[10px] text-[#444] uppercase tracking-widest mb-0.5">Movement</p>
            <p className="text-xs text-[#a0a0a0]">{shot.movement}</p>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-2 bg-amber-950/20 border border-amber-900/20 rounded px-3 py-2">
        <Lightbulb size={12} className="text-amber-600 mt-0.5 flex-shrink-0" />
        <p className="text-xs text-amber-200/70">{shot.tip}</p>
      </div>
    </div>
  );
}

function ShotSkeleton({ index }: { index: number }) {
  return (
    <div className={`animate-fade-slide-up stagger-${Math.min(index + 1, 8)} bg-[#0d0d0d] border border-[#1e1e1e] rounded-lg p-5`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <Skeleton className="w-5 h-3" />
          <Skeleton className="w-32 h-4" />
        </div>
        <Skeleton className="w-20 h-5" />
      </div>
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[0, 1, 2].map((i) => <Skeleton key={i} className="h-10" />)}
      </div>
      <Skeleton className="h-8" />
    </div>
  );
}

interface Props {
  shots: ShotTemplate[];
  loading?: boolean;
}

export function ShotList({ shots, loading }: Props) {
  return (
    <div>
      <SectionHeader label="01 — Shot List" title={loading ? 'Generating shots...' : `${shots.length} shots generated`} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <ShotSkeleton key={i} index={i} />)
          : shots.map((shot, i) => <ShotCard key={shot.id} shot={shot} index={i} />)
        }
      </div>
    </div>
  );
}
