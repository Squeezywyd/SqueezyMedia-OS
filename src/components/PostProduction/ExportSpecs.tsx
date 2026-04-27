import { Monitor, Music, Film, Layers } from 'lucide-react';
import { SectionHeader, Card, Skeleton } from '../UI';
import type { ExportSpec } from '../../data/exportSpecs';

interface Props {
  spec: ExportSpec;
  loading?: boolean;
}

export function ExportSpecs({ spec, loading }: Props) {
  if (loading) {
    return (
      <div>
        <SectionHeader label="03 — Export Settings" title="Configuring specs..." />
        <Card className="p-6">
          <Skeleton className="h-6 w-32 mb-4" />
          <div className="space-y-3">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex gap-4">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 flex-1" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  const rows = [
    { icon: <Film size={13} />, label: 'Codec', value: spec.codec },
    { icon: <Monitor size={13} />, label: 'Resolution', value: spec.resolution },
    { icon: <Layers size={13} />, label: 'Bitrate', value: spec.bitrate },
    { icon: <Film size={13} />, label: 'Frame Rate', value: spec.frameRate },
    { icon: <Monitor size={13} />, label: 'Color Space', value: spec.colorSpace },
    { icon: <Music size={13} />, label: 'Audio', value: spec.audioSpec },
    { icon: <Layers size={13} />, label: 'Aspect Ratio', value: spec.aspectRatio },
    { icon: <Film size={13} />, label: 'Container', value: spec.container },
  ];

  return (
    <div>
      <SectionHeader label="03 — Export Settings" title={spec.platform} />
      <Card className="p-6">
        <div className="divide-y divide-[#1a1a1a]">
          {rows.map((row, i) => (
            <div key={i} className={`animate-fade-slide-up stagger-${Math.min(i + 1, 8)} flex items-start gap-4 py-3 first:pt-0 last:pb-0`}>
              <div className="flex items-center gap-2 w-28 flex-shrink-0">
                <span className="text-[#444]">{row.icon}</span>
                <span className="text-xs text-[#555] uppercase tracking-widest">{row.label}</span>
              </div>
              <span className="text-xs text-[#a0a0a0] font-mono">{row.value}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 p-3 bg-amber-950/20 border border-amber-900/20 rounded">
          <p className="text-[10px] text-amber-600 uppercase tracking-widest mb-1">Notes</p>
          <p className="text-xs text-amber-200/70">{spec.notes}</p>
        </div>
      </Card>
    </div>
  );
}
