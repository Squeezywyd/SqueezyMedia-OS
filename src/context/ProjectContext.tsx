import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { LightingCondition, ShootMood, ShootDuration, ShotTemplate } from '../data/shotTemplates';
import type { ColorGradeRec } from '../data/colorGrades';
import type { MoodPalette } from '../data/moodPalettes';
import type { Platform } from '../data/exportSpecs';
import type { MusicMood, FootageDuration, DeliveredLength } from '../data/editStructures';

export interface PreProductionData {
  carMake: string;
  carModel: string;
  location: string;
  lighting: LightingCondition;
  mood: ShootMood;
  duration: ShootDuration;
  generatedAt?: number;
}

export interface PreProductionOutput {
  shotList: ShotTemplate[];
  colorGrade: ColorGradeRec;
  palette: MoodPalette;
}

export interface ShotStatus {
  completed: boolean;
  notes: string;
}

export interface PostProductionData {
  footageDuration: FootageDuration;
  deliveredLength: DeliveredLength;
  platform: Platform;
  musicMood: MusicMood;
  colorMood: string;
}

interface ProjectContextValue {
  preProduction: PreProductionData | null;
  preProductionOutput: PreProductionOutput | null;
  shotStatuses: Record<string, ShotStatus>;
  postProduction: PostProductionData | null;
  setPreProduction: (data: PreProductionData) => void;
  setPreProductionOutput: (output: PreProductionOutput) => void;
  updateShotStatus: (id: string, status: Partial<ShotStatus>) => void;
  markAllComplete: () => void;
  setPostProduction: (data: PostProductionData) => void;
  resetProject: () => void;
}

const ProjectContext = createContext<ProjectContextValue | null>(null);

const LS_PRE = 'autoframe_pre';
const LS_PRE_OUT = 'autoframe_pre_out';
const LS_SHOT_STATUS = 'autoframe_shot_status';
const LS_POST = 'autoframe_post';

function loadFromLS<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function ProjectProvider({ children }: { children: ReactNode }) {
  const [preProduction, setPreProductionState] = useState<PreProductionData | null>(
    () => loadFromLS<PreProductionData>(LS_PRE)
  );
  const [preProductionOutput, setPreProductionOutputState] = useState<PreProductionOutput | null>(
    () => loadFromLS<PreProductionOutput>(LS_PRE_OUT)
  );
  const [shotStatuses, setShotStatuses] = useState<Record<string, ShotStatus>>(
    () => loadFromLS<Record<string, ShotStatus>>(LS_SHOT_STATUS) ?? {}
  );
  const [postProduction, setPostProductionState] = useState<PostProductionData | null>(
    () => loadFromLS<PostProductionData>(LS_POST)
  );

  useEffect(() => {
    if (preProduction) localStorage.setItem(LS_PRE, JSON.stringify(preProduction));
  }, [preProduction]);

  useEffect(() => {
    if (preProductionOutput) localStorage.setItem(LS_PRE_OUT, JSON.stringify(preProductionOutput));
  }, [preProductionOutput]);

  useEffect(() => {
    localStorage.setItem(LS_SHOT_STATUS, JSON.stringify(shotStatuses));
  }, [shotStatuses]);

  useEffect(() => {
    if (postProduction) localStorage.setItem(LS_POST, JSON.stringify(postProduction));
  }, [postProduction]);

  const setPreProduction = (data: PreProductionData) => {
    setPreProductionState({ ...data, generatedAt: Date.now() });
    setShotStatuses({});
  };

  const setPreProductionOutput = (output: PreProductionOutput) => {
    setPreProductionOutputState(output);
  };

  const updateShotStatus = (id: string, status: Partial<ShotStatus>) => {
    setShotStatuses((prev) => ({
      ...prev,
      [id]: { ...{ completed: false, notes: '' }, ...prev[id], ...status },
    }));
  };

  const markAllComplete = () => {
    if (!preProductionOutput) return;
    const all: Record<string, ShotStatus> = {};
    preProductionOutput.shotList.forEach((s) => {
      all[s.id] = { completed: true, notes: shotStatuses[s.id]?.notes ?? '' };
    });
    setShotStatuses(all);
  };

  const setPostProduction = (data: PostProductionData) => {
    setPostProductionState(data);
  };

  const resetProject = () => {
    [LS_PRE, LS_PRE_OUT, LS_SHOT_STATUS, LS_POST].forEach((k) => localStorage.removeItem(k));
    setPreProductionState(null);
    setPreProductionOutputState(null);
    setShotStatuses({});
    setPostProductionState(null);
  };

  return (
    <ProjectContext.Provider
      value={{
        preProduction,
        preProductionOutput,
        shotStatuses,
        postProduction,
        setPreProduction,
        setPreProductionOutput,
        updateShotStatus,
        markAllComplete,
        setPostProduction,
        resetProject,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
}

export function useProject() {
  const ctx = useContext(ProjectContext);
  if (!ctx) throw new Error('useProject must be used within ProjectProvider');
  return ctx;
}
