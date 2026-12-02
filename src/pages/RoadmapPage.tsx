import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Circle,
  Clock,
  Loader2,
  Map,
  Plus,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { useCareerOS } from '../context/CareerOSContext';
import { requestCareerRoadmap } from '../lib/api';
import type { TaskFrequency } from '../types/career';

export const RoadmapPage: React.FC = () => {
  const {
    state,
    navigate,
    setCareerRoadmap,
    toggleRoadmapTask,
    addCustomRoadmapTask,
    setOrbitOpen,
  } = useCareerOS();

  const [hours, setHours] = useState<number>(state.profile.hoursPerWeek || 8);
  const [filter, setFilter] = useState<'all' | TaskFrequency>('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [customTitle, setCustomTitle] = useState('');

  const targetCareer = state.selectedCareer?.title || '';

  const handleGenerate = async () => {
    if (!targetCareer) return;
    setLoading(true);
    setError(null);
    try {
      const roadmap = await requestCareerRoadmap({
        careerTitle: targetCareer,
        hoursPerWeek: hours,
        profile: state.profile,
      });
      setCareerRoadmap(roadmap);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to generate roadmap right now.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim()) return;
    addCustomRoadmapTask({
      title: customTitle.trim(),
      description: 'Custom focus action added from your roadmap.',
      frequency: 'weekly',
      estimatedMinutes: 30,
      skillTag: targetCareer || 'Focus',
    });
    setCustomTitle('');
  };

  const tasks = state.roadmap?.tasks ?? [];
  const filteredTasks = filter === 'all' ? tasks : tasks.filter((t) => t.frequency === filter);
  const completedCount = tasks.filter((t) => t.completed).length;
  const pct = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  if (!state.selectedCareer) {
    return (
      <div className="glass-panel rounded-3xl p-8 sm:p-12 text-center space-y-4">
        <Map className="w-10 h-10 text-cyan-400 mx-auto" />
        <h1 className="font-display text-2xl font-bold text-white">
          Select a Primary Career Goal First
        </h1>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          Head to Career Discovery to review your top 5 matches and pick the career path you want a
          personalized roadmap for.
        </p>
        <button
          type="button"
          onClick={() => navigate('discovery')}
          className="inline-flex items-center gap-2 rounded-xl glow-cta px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
        >
          Open Career Discovery
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-300">
              <Map className="w-4 h-4" />
              Module 02 · Smart Career Roadmap
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              {state.selectedCareer.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs text-slate-200">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span>Hours/wk:</span>
              <input
                type="number"
                min={2}
                max={45}
                value={hours}
                onChange={(e) => setHours(Math.min(45, Math.max(2, Number(e.target.value) || 8)))}
                className="w-12 bg-transparent font-mono text-cyan-300 focus:outline-none text-right"
              />
            </label>

            <button
              type="button"
              onClick={() => void handleGenerate()}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl glow-cta px-4 py-2.5 text-xs sm:text-sm font-semibold text-white disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Building Roadmap...
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4" />
                  {state.roadmap ? 'Regenerate / Adapt' : 'Generate Roadmap'}
                </>
              )}
            </button>
          </div>
        </div>

        {state.roadmap && (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-300">
                {completedCount} of {tasks.length} tasks complete ({pct}%) · Est.{' '}
                {state.roadmap.estimatedDuration}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full border ${
                  state.roadmap.sourceMode === 'gemini'
                    ? 'border-cyan-400/40 bg-cyan-500/10 text-cyan-200'
                    : 'border-amber-400/40 bg-amber-500/10 text-amber-200'
                }`}
              >
                {state.roadmap.sourceMode === 'gemini'
                  ? 'Generated via Google Gemini'
                  : 'Offline Preview Fallback'}
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400 transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="text-sm text-slate-300 pt-1">{state.roadmap.overview}</p>
          </div>
        )}
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {!state.roadmap ? (
        <div className="glass-panel rounded-3xl p-8 text-center space-y-4">
          <Sparkles className="w-9 h-9 text-cyan-400 mx-auto" />
          <h2 className="font-display text-xl font-semibold text-white">
            Generate Your Personalized Roadmap
          </h2>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            CareerOS will structure realistic daily, weekly, and monthly milestones around your{' '}
            {hours} hours/week availability.
          </p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Milestones Timeline */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">Milestones Timeline</h2>
            {state.roadmap.milestones.map((ms, i) => (
              <div key={ms.id} className="glass-card rounded-2xl p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-cyan-400">
                    PHASE 0{i + 1} · {ms.timeframe}
                  </span>
                </div>
                <h3 className="font-display text-base font-semibold text-white">{ms.title}</h3>
                <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                  {ms.objectives.map((obj) => (
                    <li key={obj}>{obj}</li>
                  ))}
                </ul>
                <div className="pt-2 border-t border-slate-800/80 text-xs text-slate-400">
                  <strong className="text-slate-200">Checkpoint:</strong> {ms.assessment}
                </div>
              </div>
            ))}
          </div>

          {/* Tasks Checklist */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-lg font-semibold text-white">Action Tasks</h2>
              <div className="flex gap-1.5">
                {(['all', 'daily', 'weekly', 'monthly'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium capitalize cursor-pointer ${
                      filter === tab
                        ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
                        : 'bg-slate-900/70 text-slate-400 border border-slate-800 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleAddCustom} className="flex gap-2">
              <input
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="Add a custom study task..."
                className="input-cosmic flex-1 px-3.5 py-2 text-sm"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-3.5 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            </form>

            <div className="space-y-2.5">
              {filteredTasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => toggleRoadmapTask(task.id)}
                  className={`w-full flex items-start gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    task.completed
                      ? 'border-emerald-500/30 bg-emerald-950/15'
                      : 'border-slate-800 bg-slate-900/65 hover:border-cyan-400/40'
                  }`}
                >
                  {task.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-sm font-medium ${
                          task.completed ? 'line-through text-slate-400' : 'text-white'
                        }`}
                      >
                        {task.title}
                      </span>
                      <span className="text-[11px] font-mono text-cyan-300">+{task.xpReward} XP</span>
                    </div>
                    {task.description && (
                      <p className="text-xs text-slate-400 mt-1">{task.description}</p>
                    )}
                    <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-slate-400">
                      <span className="px-2 py-0.5 rounded bg-slate-800 capitalize">{task.frequency}</span>
                      <span>{task.estimatedMinutes} min</span>
                      <span>{task.phase}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setOrbitOpen(true)}
                className="text-xs text-cyan-300 hover:underline inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Need help breaking down a task? Ask Orbit AI →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
