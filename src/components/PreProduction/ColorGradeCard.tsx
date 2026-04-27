import { Film, Monitor, Sun, Circle } from 'lucide-react';
import { Card, SectionHeader, Badge, Skeleton } from '../UI';
import type { ColorGradeRec } from '../../data/colorGrades';

interface Props {
  grade: ColorGradeRec;
  loading?: boolean;
}

export function ColorGradeCard({ grade, loading }: Props) {
  if (loading) {
    return (
      <div>
        <SectionHeader label="02 — Color Grade" title="Analyzing palette..." />
        <Card className="p-6 space-y-5">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-16" />
          <div className="grid grid-cols-3 gap-4">
            {[0, 1, 2].map((i) => <Skeleton key={i} className="h-20" />)}
          </div>
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => <Skeleton key={i} className="h-7 w-28" />)}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <SectionHeader label="02 — Color Grade" title="Recommended Treatment" />
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="flex items-center justify-center w-9 h-9 rounded bg-amber-600/10 border border-amber-700/30">
            <Film size={16} className="text-amber-500" />
          </div>
          <div>
            <p className="text-[10px] text-[#444] uppercase tracking-widest mb-0.5">LUT Style</p>
            <h3 className="text-lg font-bold text-[#f0ece4] tracking-tight">{grade.lutName}</h3>
          </div>
        </div>

        <p className="text-sm text-[#7a7a7a] mb-6 leading-relaxed">{grade.description}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-[#0d0d0d] rounded-lg p-4 border border-[#1e1e1e]">
            <div className="flex items-center gap-1.5 mb-2">
              <Circle size={11} className="text-[#222] fill-[#222]" />
              <p className="text-[10px] text-[#444] uppercase tracking-widest">Shadows</p>
            </div>
            <p className="text-xs text-[#9a9a9a] leading-relaxed">{grade.shadowDirection}</p>
          </div>
          <div className="bg-[#0d0d0d] rounded-lg p-4 border border-[#1e1e1e]">
            <div className="flex items-center gap-1.5 mb-2">
              <Monitor size={11} className="text-[#555]" />
              <p className="text-[10px] text-[#444] uppercase tracking-widest">Midtones</p>
            </div>
            <p className="text-xs text-[#9a9a9a] leading-relaxed">{grade.midtoneTreatment}</p>
          </div>
          <div className="bg-[#0d0d0d] rounded-lg p-4 border border-[#1e1e1e]">
            <div className="flex items-center gap-1.5 mb-2">
              <Sun size={11} className="text-amber-600" />
              <p className="text-[10px] text-[#444] uppercase tracking-widest">Highlights</p>
            </div>
            <p className="text-xs text-[#9a9a9a] leading-relaxed">{grade.highlightApproach}</p>
          </div>
        </div>

        <div>
          <p className="text-[10px] text-[#444] uppercase tracking-widest mb-2.5">Reference Films & Campaigns</p>
          <div className="flex flex-wrap gap-2">
            {grade.references.map((ref) => (
              <Badge key={ref} variant="neutral">{ref}</Badge>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
