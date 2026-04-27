import { useState, useEffect } from 'react';
import { PageWrapper } from '../components/Layout/PageWrapper';
import { PreProductionForm } from '../components/PreProduction/PreProductionForm';
import { ShotList } from '../components/PreProduction/ShotList';
import { ColorGradeCard } from '../components/PreProduction/ColorGradeCard';
import { MoodPalette } from '../components/PreProduction/MoodPalette';
import { useProject } from '../context/ProjectContext';

export function PreProductionPage() {
  const { preProduction, preProductionOutput } = useProject();
  const [loading, setLoading] = useState(false);
  const [showOutput, setShowOutput] = useState(!!preProductionOutput);

  const handleGenerate = () => {
    setLoading(true);
    setShowOutput(false);
    setTimeout(() => {
      setLoading(false);
      setShowOutput(true);
    }, 1500);
  };

  useEffect(() => {
    if (preProductionOutput && !showOutput) setShowOutput(true);
  }, [preProductionOutput]);

  return (
    <PageWrapper
      title="Pre-Production"
      subtitle="Configure your shoot parameters and generate a complete shot package."
    >
      <div className="space-y-10">
        <PreProductionForm onGenerate={handleGenerate} initialData={preProduction} />

        {(showOutput || loading) && preProductionOutput && (
          <div className="space-y-12">
            <ShotList shots={preProductionOutput.shotList} loading={loading} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <ColorGradeCard grade={preProductionOutput.colorGrade} loading={loading} />
              <MoodPalette palette={preProductionOutput.palette} loading={loading} />
            </div>
          </div>
        )}

        {loading && !preProductionOutput && (
          <div className="space-y-12">
            <ShotList shots={[]} loading />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <ColorGradeCard grade={{ lutName: '', shadowDirection: '', midtoneTreatment: '', highlightApproach: '', references: [], description: '' }} loading />
              <MoodPalette palette={{ name: '', description: '', swatches: [] }} loading />
            </div>
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
