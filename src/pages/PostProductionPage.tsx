import { useState, useEffect } from 'react';
import { PageWrapper } from '../components/Layout/PageWrapper';
import { PostProductionForm } from '../components/PostProduction/PostProductionForm';
import { Timeline } from '../components/PostProduction/Timeline';
import { GradeGuide } from '../components/PostProduction/GradeGuide';
import { ExportSpecs } from '../components/PostProduction/ExportSpecs';
import { CaptionCard } from '../components/PostProduction/CaptionCard';
import { useProject } from '../context/ProjectContext';
import { generateEditStructure, generatePostColorGrade } from '../data/editStructures';
import { exportSpecs } from '../data/exportSpecs';

export function PostProductionPage() {
  const { postProduction, preProduction } = useProject();
  const [loading, setLoading] = useState(false);
  const [showOutput, setShowOutput] = useState(!!postProduction);

  const handleGenerate = () => {
    setLoading(true);
    setShowOutput(false);
    setTimeout(() => {
      setLoading(false);
      setShowOutput(true);
    }, 1600);
  };

  useEffect(() => {
    if (postProduction && !showOutput) setShowOutput(true);
  }, [postProduction]);

  const output = postProduction ? {
    structure: generateEditStructure(postProduction.platform, postProduction.deliveredLength, postProduction.musicMood),
    postGrades: generatePostColorGrade(postProduction.colorMood),
    spec: exportSpecs[postProduction.platform],
  } : null;

  return (
    <PageWrapper
      title="Post-Production"
      subtitle="Generate your edit structure, color grade guide, export specs, and social captions."
    >
      <div className="space-y-10">
        <PostProductionForm onGenerate={handleGenerate} />

        {(showOutput || loading) && postProduction && output && (
          <div className="space-y-12">
            <Timeline
              structure={output.structure}
              deliveredLength={postProduction.deliveredLength}
              loading={loading}
            />
            <GradeGuide
              grades={output.postGrades}
              colorMood={postProduction.colorMood}
              loading={loading}
            />
            <ExportSpecs spec={output.spec} loading={loading} />
            <CaptionCard
              platform={postProduction.platform}
              preProduction={preProduction}
              loading={loading}
            />
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
