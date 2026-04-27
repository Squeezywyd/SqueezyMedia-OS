import { SectionHeader, Skeleton, Card } from '../UI';
import type { MoodPalette as MoodPaletteType } from '../../data/moodPalettes';

interface Props {
  palette: MoodPaletteType;
  loading?: boolean;
}

export function MoodPalette({ palette, loading }: Props) {
  if (loading) {
    return (
      <div>
        <SectionHeader label="03 — Mood Palette" title="Building palette..." />
        <Card className="p-6">
          <Skeleton className="h-5 w-32 mb-3" />
          <Skeleton className="h-4 w-full mb-6" />
          <div className="flex gap-3">
            {[0, 1, 2, 3, 4].map((i) => <Skeleton key={i} className="flex-1 h-24 rounded-lg" />)}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <SectionHeader label="03 — Mood Palette" title={palette.name} />
      <Card className="p-6">
        <p className="text-sm text-[#6a6a6a] mb-6 leading-relaxed">{palette.description}</p>

        <div className="flex gap-2 sm:gap-3 mb-4">
          {palette.swatches.map((swatch, i) => (
            <div key={i} className={`animate-fade-slide-up stagger-${i + 1} flex-1 rounded-lg overflow-hidden border border-white/5`}>
              <div className="h-20 sm:h-28 w-full transition-transform duration-300 hover:scale-105" style={{ backgroundColor: swatch.hex }} />
              <div className="bg-[#0d0d0d] px-2 py-2.5 border-t border-[#1e1e1e]">
                <p className="text-[10px] font-mono text-amber-500/80 mb-0.5">{swatch.hex}</p>
                <p className="text-[10px] text-[#555] leading-tight">{swatch.name}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-1.5 mt-4">
          {palette.swatches.map((swatch, i) => (
            <div key={i} className="flex-1 h-1 rounded-full" style={{ backgroundColor: swatch.hex }} />
          ))}
        </div>
      </Card>
    </div>
  );
}
