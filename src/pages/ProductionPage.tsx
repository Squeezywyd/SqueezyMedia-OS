import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckSquare, Filter } from 'lucide-react';
import { PageWrapper } from '../components/Layout/PageWrapper';
import { ShotCard } from '../components/Production/ShotCard';
import { ProgressBar } from '../components/Production/ProgressBar';
import { Button, Card } from '../components/UI';
import { useProject } from '../context/ProjectContext';

type FilterMode = 'all' | 'completed' | 'remaining';

export function ProductionPage() {
  const { preProductionOutput, shotStatuses, markAllComplete } = useProject();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<FilterMode>('all');

  if (!preProductionOutput) {
    return (
      <PageWrapper title="Production" subtitle="On-set checklist and shot tracking.">
        <Card className="p-10 text-center">
          <div className="w-12 h-12 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center mx-auto mb-4">
            <CheckSquare size={20} className="text-[#444]" />
          </div>
          <h3 className="text-sm font-semibold text-[#f0ece4] mb-2">No shot list yet</h3>
          <p className="text-sm text-[#555] mb-6 max-w-sm mx-auto">
            Complete Pre-Production first to generate your shot list, then come back here on shoot day.
          </p>
          <Button onClick={() => navigate('/')}>Go to Pre-Production</Button>
        </Card>
      </PageWrapper>
    );
  }

  const shots = preProductionOutput.shotList;
  const completed = shots.filter((s) => shotStatuses[s.id]?.completed).length;

  const filtered = shots.filter((s) => {
    if (filter === 'completed') return shotStatuses[s.id]?.completed;
    if (filter === 'remaining') return !shotStatuses[s.id]?.completed;
    return true;
  });

  const filterBtns: { label: string; value: FilterMode }[] = [
    { label: 'All', value: 'all' },
    { label: 'Completed', value: 'completed' },
    { label: 'Remaining', value: 'remaining' },
  ];

  return (
    <PageWrapper title="Production" subtitle="On-set checklist — track shots and add field notes in real-time.">
      <div className="space-y-6">
        <Card className="p-5">
          <ProgressBar completed={completed} total={shots.length} />
          <div className="flex items-center justify-between gap-4 mt-5">
            <div className="flex items-center gap-1.5">
              <Filter size={13} className="text-[#444]" />
              <div className="flex gap-1">
                {filterBtns.map((btn) => (
                  <button
                    key={btn.value}
                    onClick={() => setFilter(btn.value)}
                    className={`px-3 py-1.5 rounded text-xs font-medium transition-all cursor-pointer ${
                      filter === btn.value
                        ? 'bg-amber-600/10 text-amber-400 border border-amber-700/30'
                        : 'text-[#555] hover:text-[#8a8a8a] hover:bg-[#111] border border-transparent'
                    }`}
                  >
                    {btn.label}
                    {btn.value === 'remaining' && ` (${shots.length - completed})`}
                    {btn.value === 'completed' && ` (${completed})`}
                  </button>
                ))}
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={markAllComplete} disabled={completed === shots.length}>
              <CheckSquare size={13} />
              Mark All Complete
            </Button>
          </div>
        </Card>

        {filtered.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-sm text-[#555]">
              {filter === 'completed' ? 'No shots completed yet.' : 'All shots are complete!'}
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {filtered.map((shot, i) => (
              <ShotCard key={shot.id} shot={shot} index={i} />
            ))}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
