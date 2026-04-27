interface Props {
  completed: number;
  total: number;
}

export function ProgressBar({ completed, total }: Props) {
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-[#555] uppercase tracking-widest">Progress</span>
        <span className="text-xs font-mono text-amber-500">{completed} of {total} shots</span>
      </div>
      <div className="h-1 bg-[#1a1a1a] rounded-full overflow-hidden">
        <div className="h-full bg-amber-600 rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
      <div className="flex justify-end mt-1">
        <span className="text-[10px] text-[#444] font-mono">{pct}%</span>
      </div>
    </div>
  );
}
