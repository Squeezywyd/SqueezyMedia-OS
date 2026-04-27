import { SectionHeader, Card, Badge, Skeleton } from '../UI';
import type { EditStructure } from '../../data/editStructures';

const ENERGY_COLORS: Record<string, string> = {
  Low:       '#1e3a2e',
  Building:  '#3a4a20',
  Peak:      '#c9973a',
  Resolving: '#2e3a4a',
  Mid:       '#3a3020',
};

const ENERGY_TEXT: Record<string, string> = {
  Low:       'text-green-600',
  Building:  'text-yellow-600',
  Peak:      'text-amber-500',
  Resolving: 'text-blue-600',
  Mid:       'text-orange-600',
};

interface Props {
  structure: EditStructure;
  deliveredLength: string;
  loading?: boolean;
}

export function Timeline({ structure, deliveredLength, loading }: Props) {
  if (loading) {
    return (
      <div>
        <SectionHeader label="01 — Edit Structure" title="Building timeline..." />
        <Card className="p-6">
          <div className="flex gap-1 h-16 mb-6">
            {[35, 25, 20, 20].map((w, i) => (
              <div key={i} className="skeleton rounded" style={{ width: `${w}%` }} />
            ))}
          </div>
          <div className="space-y-4">
            {[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-24" />)}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <SectionHeader label="01 — Edit Structure" title={`${deliveredLength} Timeline`} />
      <Card className="p-6">
        <div className="mb-5 p-3 bg-amber-950/20 border border-amber-900/20 rounded">
          <p className="text-[10px] text-amber-600 uppercase tracking-widest mb-1">Platform Rule</p>
          <p className="text-xs text-amber-200/70">{structure.platformHook}</p>
        </div>

        <div className="mb-6">
          <p className="text-[10px] text-[#444] uppercase tracking-widest mb-2.5">Visual Timeline</p>
          <div className="flex gap-0.5 h-10 rounded-lg overflow-hidden">
            {structure.sections.map((section, i) => (
              <div
                key={i}
                className="flex items-center justify-center relative animate-fade-slide-up"
                style={{ width: `${section.percentage}%`, backgroundColor: ENERGY_COLORS[section.musicEnergy], animationDelay: `${i * 0.08}s` }}
                title={`${section.name} — ${section.percentage}%`}
              >
                <span className="text-[9px] font-medium text-white/60 truncate px-1 hidden sm:block">{section.name}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-0.5 mt-1">
            {structure.sections.map((section, i) => (
              <div key={i} style={{ width: `${section.percentage}%` }}>
                <span className="text-[9px] text-[#444] font-mono">{section.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {structure.sections.map((section, i) => (
            <div key={i} className={`animate-fade-slide-up stagger-${Math.min(i + 1, 8)} bg-[#0d0d0d] border border-[#1e1e1e] rounded-lg p-4`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ENERGY_COLORS[section.musicEnergy] }} />
                  <span className="text-sm font-semibold text-[#f0ece4]">{section.name}</span>
                  <span className="text-xs font-mono text-[#444]">{section.percentage}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-medium ${ENERGY_TEXT[section.musicEnergy]}`}>{section.musicEnergy}</span>
                  {section.slowMotion && <Badge variant="blue">Slow-Mo</Badge>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <p className="text-[10px] text-[#444] uppercase tracking-widest mb-1">Cut Pace</p>
                  <p className="text-xs text-[#8a8a8a]">{section.cutPace}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#444] uppercase tracking-widest mb-1">Footage</p>
                  <p className="text-xs text-[#8a8a8a]">{section.footageType}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#444] uppercase tracking-widest mb-1">Color Note</p>
                  <p className="text-xs text-amber-600/70">{section.colorNote}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 p-3 bg-[#0d0d0d] border border-[#1e1e1e] rounded">
          <p className="text-[10px] text-[#444] uppercase tracking-widest mb-1">Editing Style</p>
          <p className="text-xs text-[#7a7a7a]">{structure.editingStyle}</p>
          <p className="text-xs text-[#555] mt-1">{structure.totalPacing}</p>
        </div>
      </Card>
    </div>
  );
}
