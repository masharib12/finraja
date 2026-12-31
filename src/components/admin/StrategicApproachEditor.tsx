import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from 'lucide-react';
import { AVAILABLE_ICONS, DynamicIcon } from '../DynamicIcon.tsx';
import type {
  ApplicationTrackerConfig,
  ApplicationTrackerStep,
  HomepageData,
  ProcessStageItem,
} from '../../types/cms.ts';

interface StrategicApproachEditorProps {
  draftHome: HomepageData;
  onChange: (next: HomepageData) => void;
  onSave: () => void;
  busy: boolean;
  inputCls: string;
  textAreaCls: string;
  goldBtn: string;
}

const DEFAULT_TRACKER: ApplicationTrackerConfig = {
  eyebrow: 'OUR STRATEGIC APPROACH',
  cardLabel: 'Application File',
  title: 'PSI – Industrial Promotion Subsidy',
  badgeLabel: 'ILLUSTRATION',
  progressPercent: 72,
  disclaimer:
    'Visual illustration of Finraja’s workflow — not live client application data. Actual timelines vary by department and scheme.',
  steps: [],
};

export function StrategicApproachEditor({
  draftHome,
  onChange,
  onSave,
  busy,
  inputCls,
  textAreaCls,
  goldBtn,
}: StrategicApproachEditorProps) {
  const tracker = draftHome.applicationTracker ?? DEFAULT_TRACKER;
  const roadmapSection = draftHome.sections.find((s) => s.key === 'roadmap');

  const sortedStages = [...(draftHome.processStages ?? [])].sort(
    (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
  );

  const sortedSteps = [...(tracker.steps ?? [])].sort(
    (a, b) => a.sortOrder - b.sortOrder,
  );

  const updateRoadmapSection = (field: 'heading' | 'subheading', value: string) => {
    onChange({
      ...draftHome,
      sections: draftHome.sections.map((s) =>
        s.key === 'roadmap' ? { ...s, [field]: value } : s,
      ),
    });
  };

  const updateStage = (idx: number, patch: Partial<ProcessStageItem>) => {
    const nextStages = sortedStages.map((st, i) =>
      i === idx ? { ...st, ...patch, sortOrder: i + 1 } : { ...st, sortOrder: i + 1 },
    );
    onChange({ ...draftHome, processStages: nextStages });
  };

  const moveStage = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= sortedStages.length) return;
    const copy = [...sortedStages];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);
    onChange({
      ...draftHome,
      processStages: copy.map((st, i) => ({ ...st, sortOrder: i + 1 })),
    });
  };

  const addStage = () => {
    const n = sortedStages.length + 1;
    const nextStages: ProcessStageItem[] = [
      ...sortedStages,
      {
        id: `stage-${Date.now()}`,
        stage: `Stage ${String(n).padStart(2, '0')}`,
        title: 'New Stage',
        description: '',
        timeline: '',
        icon: 'Compass',
        sortOrder: n,
        checklist: [],
      },
    ];
    onChange({ ...draftHome, processStages: nextStages });
  };

  const removeStage = (idx: number) => {
    const nextStages = sortedStages
      .filter((_, i) => i !== idx)
      .map((st, i) => ({ ...st, sortOrder: i + 1 }));
    onChange({ ...draftHome, processStages: nextStages });
  };

  const updateTracker = (patch: Partial<ApplicationTrackerConfig>) => {
    onChange({
      ...draftHome,
      applicationTracker: {
        ...tracker,
        ...patch,
      },
    });
  };

  const updateStep = (idx: number, patch: Partial<ApplicationTrackerStep>) => {
    const nextSteps = sortedSteps.map((step, i) =>
      i === idx ? { ...step, ...patch, sortOrder: i + 1 } : { ...step, sortOrder: i + 1 },
    );
    updateTracker({ steps: nextSteps });
  };

  const moveStep = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= sortedSteps.length) return;
    const copy = [...sortedSteps];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);
    updateTracker({
      steps: copy.map((step, i) => ({ ...step, sortOrder: i + 1 })),
    });
  };

  const addStep = () => {
    const n = sortedSteps.length + 1;
    updateTracker({
      steps: [
        ...sortedSteps,
        {
          id: `trk-${Date.now()}`,
          label: 'New status step',
          state: 'pending',
          sortOrder: n,
        },
      ],
    });
  };

  const removeStep = (idx: number) => {
    updateTracker({
      steps: sortedSteps
        .filter((_, i) => i !== idx)
        .map((step, i) => ({ ...step, sortOrder: i + 1 })),
    });
  };

  return (
    <div className="space-y-6">
      {/* Section Header & Left Roadmap Stages */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              Strategic Approach — 3-Stage Roadmap
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Edit the section heading, stage labels, descriptions, icons, and display order. Saved directly to MySQL 8.
            </p>
          </div>
          <button type="button" onClick={onSave} disabled={busy} className={goldBtn}>
            <Save className="h-3.5 w-3.5" />
            Save Strategic Approach
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Eyebrow Label
            </label>
            <input
              className={inputCls}
              value={tracker.eyebrow}
              onChange={(e) => updateTracker({ eyebrow: e.target.value })}
              placeholder="OUR STRATEGIC APPROACH"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Section Heading
            </label>
            <input
              className={inputCls}
              value={roadmapSection?.heading ?? ''}
              onChange={(e) => updateRoadmapSection('heading', e.target.value)}
              placeholder="A clear 3-stage roadmap, from eligibility to disbursement"
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Supporting Paragraph
            </label>
            <textarea
              rows={2}
              className={textAreaCls}
              value={roadmapSection?.subheading ?? ''}
              onChange={(e) => updateRoadmapSection('subheading', e.target.value)}
              placeholder="Supporting intro text for the Strategic Approach section"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
            Roadmap Stages ({sortedStages.length})
          </h3>
          <button
            type="button"
            onClick={addStage}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Stage
          </button>
        </div>

        <div className="mt-3 space-y-3">
          {sortedStages.map((stage, idx) => (
            <div
              key={stage.id || `stage-edit-${idx}`}
              className="rounded-lg border border-slate-200 bg-slate-50 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/80">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B214D] text-[#FFC906]">
                    <DynamicIcon name={stage.icon || 'Compass'} className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold text-slate-900">
                    {stage.stage || `Stage 0${idx + 1}`}: {stage.title || 'Untitled'}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveStage(idx, -1)}
                    disabled={idx === 0}
                    className="rounded border border-slate-300 bg-white p-1 disabled:opacity-40 cursor-pointer"
                    aria-label="Move stage up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveStage(idx, 1)}
                    disabled={idx === sortedStages.length - 1}
                    className="rounded border border-slate-300 bg-white p-1 disabled:opacity-40 cursor-pointer"
                    aria-label="Move stage down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeStage(idx)}
                    disabled={sortedStages.length <= 1}
                    className="ml-1 rounded border border-red-200 bg-white p-1 text-red-600 hover:bg-red-50 disabled:opacity-40 cursor-pointer"
                    aria-label="Remove stage"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-12">
                <div className="sm:col-span-3">
                  <label className="mb-1 block text-[11px] font-medium text-slate-600">
                    Stage Label
                  </label>
                  <input
                    className={inputCls}
                    value={stage.stage}
                    onChange={(e) => updateStage(idx, { stage: e.target.value })}
                    placeholder="Stage 01"
                  />
                </div>
                <div className="sm:col-span-4">
                  <label className="mb-1 block text-[11px] font-medium text-slate-600">
                    Stage Title
                  </label>
                  <input
                    className={inputCls}
                    value={stage.title}
                    onChange={(e) => updateStage(idx, { title: e.target.value })}
                    placeholder="Eligibility Mapping"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-[11px] font-medium text-slate-600">
                    Timeline Note
                  </label>
                  <input
                    className={inputCls}
                    value={stage.timeline}
                    onChange={(e) => updateStage(idx, { timeline: e.target.value })}
                    placeholder="Initial review"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="mb-1 block text-[11px] font-medium text-slate-600">
                    Icon
                  </label>
                  <select
                    className={inputCls}
                    value={stage.icon || 'Compass'}
                    onChange={(e) => updateStage(idx, { icon: e.target.value })}
                  >
                    {AVAILABLE_ICONS.map((iconName) => (
                      <option key={iconName} value={iconName}>
                        {iconName}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-12">
                  <label className="mb-1 block text-[11px] font-medium text-slate-600">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    className={textAreaCls}
                    value={stage.description}
                    onChange={(e) => updateStage(idx, { description: e.target.value })}
                    placeholder="Describe what Finraja completes in this stage"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Card — Application Progress Tracker */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              Application Progress Tracker Card
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Configure the glass status card title, progress bar, disclaimer, and 5 illustrative status rows.
            </p>
          </div>
          <button
            type="button"
            onClick={addStep}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Status Step
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-3">
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Card Top Label
            </label>
            <input
              className={inputCls}
              value={tracker.cardLabel}
              onChange={(e) => updateTracker({ cardLabel: e.target.value })}
              placeholder="Application File"
            />
          </div>
          <div className="md:col-span-5">
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Tracker Title
            </label>
            <input
              className={inputCls}
              value={tracker.title}
              onChange={(e) => updateTracker({ title: e.target.value })}
              placeholder="PSI – Industrial Promotion Subsidy"
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Illustration Label
            </label>
            <input
              className={inputCls}
              value={tracker.badgeLabel}
              onChange={(e) => updateTracker({ badgeLabel: e.target.value })}
              placeholder="ILLUSTRATION"
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Progress (%)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              className={inputCls}
              value={tracker.progressPercent}
              onChange={(e) =>
                updateTracker({
                  progressPercent: Math.min(100, Math.max(0, Number(e.target.value) || 0)),
                })
              }
            />
          </div>
          <div className="md:col-span-12">
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Illustration Disclaimer
            </label>
            <input
              className={inputCls}
              value={tracker.disclaimer}
              onChange={(e) => updateTracker({ disclaimer: e.target.value })}
              placeholder="Visual illustration of Finraja's workflow..."
            />
          </div>
        </div>

        <div className="mt-5 space-y-2.5">
          {sortedSteps.map((step, idx) => (
            <div
              key={step.id || `step-edit-${idx}`}
              className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 sm:flex-nowrap"
            >
              <span className="w-6 shrink-0 font-mono text-xs font-semibold text-slate-500">
                0{idx + 1}
              </span>
              <input
                className={`${inputCls} min-w-[200px] flex-1`}
                value={step.label}
                onChange={(e) => updateStep(idx, { label: e.target.value })}
                placeholder="Status label"
              />
              <select
                className={`${inputCls} w-36 shrink-0`}
                value={step.state}
                onChange={(e) =>
                  updateStep(idx, {
                    state: e.target.value as ApplicationTrackerStep['state'],
                  })
                }
                aria-label={`Status state for step ${idx + 1}`}
              >
                <option value="completed">Completed</option>
                <option value="active">Active (Spinner)</option>
                <option value="pending">Pending</option>
              </select>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveStep(idx, -1)}
                  disabled={idx === 0}
                  className="rounded border border-slate-300 bg-white p-1.5 disabled:opacity-40 cursor-pointer"
                  aria-label="Move status up"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveStep(idx, 1)}
                  disabled={idx === sortedSteps.length - 1}
                  className="rounded border border-slate-300 bg-white p-1.5 disabled:opacity-40 cursor-pointer"
                  aria-label="Move status down"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeStep(idx)}
                  disabled={sortedSteps.length <= 1}
                  className="rounded border border-red-200 bg-white p-1.5 text-red-600 hover:bg-red-50 disabled:opacity-40 cursor-pointer"
                  aria-label="Remove status"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
