import { Copy } from 'lucide-react';
import { SectionHeader, Card, Badge, Skeleton, useToast, Toast } from '../UI';
import { captionTemplates, fillCaptionPlaceholders } from '../../data/captionTemplates';
import type { Platform } from '../../data/exportSpecs';
import type { PreProductionData } from '../../context/ProjectContext';

interface Props {
  platform: Platform;
  preProduction: PreProductionData | null;
  loading?: boolean;
}

const TONE_COLORS: Record<string, 'amber' | 'blue' | 'green'> = {
  Hype: 'amber',
  Storytelling: 'blue',
  Minimal: 'green',
};

export function CaptionCard({ platform, preProduction, loading }: Props) {
  const { visible, message, show } = useToast();
  const templates = captionTemplates[platform] ?? [];

  const copy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    show('Caption copied!');
  };

  if (loading) {
    return (
      <div>
        <SectionHeader label="04 — Caption Templates" title="Writing captions..." />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => <Skeleton key={i} className="h-56" />)}
        </div>
      </div>
    );
  }

  return (
    <div>
      <SectionHeader label="04 — Caption Templates" title={`${platform} Captions`} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {templates.map((template) => {
          const filled = fillCaptionPlaceholders(
            template.text,
            preProduction ? `${preProduction.carMake} ${preProduction.carModel}` : undefined,
            preProduction?.location,
            preProduction?.carMake
          );

          return (
            <Card key={template.tone} className="p-5 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <Badge variant={TONE_COLORS[template.tone]}>{template.tone}</Badge>
                <button
                  onClick={() => copy(filled)}
                  className="flex items-center gap-1.5 text-xs text-[#555] hover:text-amber-400 transition-colors cursor-pointer"
                >
                  <Copy size={12} />
                  Copy
                </button>
              </div>
              <p className="text-xs text-[#7a7a7a] leading-relaxed flex-1 whitespace-pre-line">{filled}</p>
            </Card>
          );
        })}
      </div>

      <Toast visible={visible} message={message} />
    </div>
  );
}
