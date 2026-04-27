import { Circle, Monitor, Sun } from 'lucide-react';
import { SectionHeader, Skeleton } from '../UI';
import type { PostColorGrade } from '../../data/editStructures';

interface Props {
  grades: PostColorGrade[];
  colorMood: string;
  loading?: boolean;
}

export function GradeGuide({ grades, colorMood, loading }: Props) {
  if (loading) {
    return (
      <div>
        <SectionHeader label="02 — Color Grade Guide" title="Preparing grade..." />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-36" />)}
        </div>
      </div>
    );
  }

  return (
    <div>
      <SectionHeader label="02 — Color Grade Guide" title={colorMood} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {grades.map((grade, i) => (
          <div key={i} className={`animate-fade-slide-up stagger-${i + 1} bg-[#0d0d0d] border border-[#1e1e1e] rounded-lg p-5`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-[#f0ece4]">{grade.section}</h3>
              <span className="text-xs font-mono text-amber-600/60">{grade.lutAesthetic}</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <Circle size={11} className="text-[#222] fill-[#222] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-[#444] uppercase tracking-widest mb-0.5">Shadows</p>
                  <p className="text-xs text-[#7a7a7a]">{grade.shadows}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Monitor size={11} className="text-[#555] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-[#444] uppercase tracking-widest mb-0.5">Midtones</p>
                  <p className="text-xs text-[#7a7a7a]">{grade.midtones}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Sun size={11} className="text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-[#444] uppercase tracking-widest mb-0.5">Highlights</p>
                  <p className="text-xs text-[#7a7a7a]">{grade.highlights}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
