import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Compass,
  Columns2,
  Loader2,
  Sparkles,
  Target,
} from 'lucide-react';
import { useCareerOS } from '../context/CareerOSContext';
import { requestCareerDiscovery } from '../lib/api';
import type { CareerMatch } from '../types/career';

export const CareerDiscoveryPage: React.FC = () => {
  const {
    state,
    setDiscoveryResult,
    toggleFavoriteCareer,
    selectPrimaryCareer,
    navigate,
  } = useCareerOS();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(
    state.selectedCareer?.id || state.discovery?.recommendations[0]?.id || null
  );
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const handleAnalyze = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await requestCareerDiscovery(state.profile);
      setDiscoveryResult(result);
      if (result.recommendations[0]) {
        setActiveId(result.recommendations[0].id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not run career discovery.');
    } finally {
      setLoading(false);
    }
  };

  const recommendations = state.discovery?.recommendations ?? [];
  const activeCareer: CareerMatch | undefined =
    recommendations.find((r) => r.id === activeId) ?? recommendations[0];

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : [...prev.slice(1), id]
    );
  };

  const comparedCareers = recommendations.filter((r) => compareIds.includes(r.id));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-300">
            <Compass className="w-4 h-4" />
            Module 01 · Career Discovery
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Discover Your Top 5 Career Paths
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl">
            Tailored to your background ({state.profile.stream.replace(/_/g, ' ')},{' '}
            {state.profile.hoursPerWeek} hrs/week). Recommendations explain why each role fits—not
            a personality diagnosis.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!state.profile.onboardingCompleted && (
            <button
              type="button"
              onClick={() => navigate('onboarding')}
              className="rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-medium text-slate-200 hover:bg-slate-800 cursor-pointer"
            >
              Edit Profile First
            </button>
          )}
          <button
            type="button"
            onClick={() => void handleAnalyze()}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl glow-cta px-5 py-3 text-sm font-semibold text-white disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing Profile...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                {state.discovery ? 'Refresh Career Matches' : 'Generate Top 5 Matches'}
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {!state.discovery ? (
        <div className="glass-panel rounded-3xl p-8 sm:p-12 text-center space-y-4">
          <Compass className="w-10 h-10 text-cyan-400 mx-auto" />
          <h2 className="font-display text-xl font-semibold text-white">
            Ready to discover personalized career matches?
          </h2>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            Click &ldquo;Generate Top 5 Matches&rdquo; to analyze your skills, interests, and goals
            {state.profile.interests.length > 0
              ? ` (${state.profile.interests.slice(0, 3).join(', ')})`
              : ''}.
          </p>
        </div>
      ) : (
        <>
          {/* Analysis Summary + Honest Source Mode Badge */}
          <div className="glass-card rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Profile Synthesis
              </span>
              <span
                className={`text-[11px] px-2.5 py-0.5 rounded-full border ${
                  state.discovery.sourceMode === 'gemini'
                    ? 'border-cyan-400/40 bg-cyan-500/10 text-cyan-200'
                    : 'border-amber-400/40 bg-amber-500/10 text-amber-200'
                }`}
              >
                {state.discovery.sourceMode === 'gemini'
                  ? 'Generated via Google Gemini'
                  : 'Offline Preview Fallback (Not Live AI)'}
              </span>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">{state.discovery.analysisSummary}</p>
            <p className="text-xs text-slate-400">{state.discovery.disclaimer}</p>
          </div>

          {/* 5 Recommendations List + Selected Detail View */}
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-3">
              {recommendations.map((rec, idx) => {
                const isSelectedGoal = state.selectedCareer?.id === rec.id;
                const isViewing = activeCareer?.id === rec.id;
                const isFav = state.favoriteCareerIds.includes(rec.id);
                const isComparing = compareIds.includes(rec.id);

                return (
                  <div
                    key={rec.id}
                    className={`rounded-2xl p-4 border transition-all ${
                      isViewing
                        ? 'border-cyan-400/60 bg-slate-900/90 shadow-lg shadow-cyan-500/10'
                        : 'border-slate-800 bg-slate-900/55 hover:border-slate-700'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveId(rec.id)}
                      className="w-full text-left cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-mono text-cyan-400">
                            MATCH #{idx + 1} · {rec.matchScore}% FIT
                          </span>
                          <h3 className="font-display text-base font-semibold text-white mt-0.5">
                            {rec.title}
                          </h3>
                        </div>
                        {isSelectedGoal && (
                          <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 px-2.5 py-0.5 text-[11px] text-emerald-300">
                            <CheckCircle2 className="w-3 h-3" /> Active Goal
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">{rec.tagline}</p>
                    </button>

                    <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => toggleFavoriteCareer(rec.id)}
                        className={`inline-flex items-center gap-1 cursor-pointer ${
                          isFav ? 'text-amber-300' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                        {isFav ? 'Saved' : 'Save'}
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleCompare(rec.id)}
                        className={`inline-flex items-center gap-1 cursor-pointer ${
                          isComparing ? 'text-cyan-300' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Columns2 className="w-3.5 h-3.5" />
                        {isComparing ? 'Comparing' : 'Compare'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Active Career Detail Panel */}
            {activeCareer && (
              <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono text-cyan-300">
                      {activeCareer.matchScore}% PROFILE MATCH
                    </span>
                    <h2 className="font-display text-2xl font-bold text-white mt-0.5">
                      {activeCareer.title}
                    </h2>
                    <p className="text-sm text-slate-300 mt-1">{activeCareer.tagline}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      selectPrimaryCareer(activeCareer);
                      navigate('roadmap');
                    }}
                    className="inline-flex items-center gap-2 rounded-xl glow-cta px-4 py-2.5 text-xs sm:text-sm font-semibold text-white cursor-pointer"
                  >
                    <Target className="w-4 h-4" />
                    {state.selectedCareer?.id === activeCareer.id
                      ? 'Go to Roadmap'
                      : 'Select Career & Build Roadmap'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="rounded-2xl bg-slate-900/75 border border-slate-800 p-4 space-y-1.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-violet-300">
                    Why It Matches You
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">{activeCareer.whyItMatches}</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-4 space-y-2">
                    <div className="text-xs font-semibold text-emerald-300">Skills You Already Bring</div>
                    <div className="flex flex-wrap gap-1.5">
                      {(activeCareer.relevantSkillsUserHas.length
                        ? activeCareer.relevantSkillsUserHas
                        : ['Foundational curiosity']
                      ).map((s) => (
                        <span key={s} className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs text-emerald-200">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-4 space-y-2">
                    <div className="text-xs font-semibold text-cyan-300">Skills to Develop</div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeCareer.skillsToDevelop.map((s) => (
                        <span key={s} className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-xs text-cyan-200">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Typical Responsibilities &amp; Day-to-Day
                  </div>
                  <p className="text-slate-300 text-xs">{activeCareer.dayInLife}</p>
                  <ul className="list-disc list-inside space-y-1 text-slate-300 text-xs">
                    {activeCareer.typicalResponsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 text-xs">
                  <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-3.5 space-y-1">
                    <div className="font-semibold text-slate-200">Career Progression</div>
                    <p className="text-slate-400">{activeCareer.progressionPath.join(' → ')}</p>
                  </div>
                  <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-3.5 space-y-1">
                    <div className="font-semibold text-slate-200">Suggested Starter Projects</div>
                    <p className="text-slate-400">{activeCareer.projectIdeas.join(' · ')}</p>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 border-t border-slate-800 pt-3">
                  Note: {activeCareer.compensationNote}
                </p>
              </div>
            )}
          </div>

          {/* Side-by-Side Comparison */}
          {comparedCareers.length >= 2 && (
            <div className="glass-panel rounded-3xl p-6 space-y-4 overflow-x-auto">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-white">
                  Career Comparison ({comparedCareers.length})
                </h3>
                <button
                  type="button"
                  onClick={() => setCompareIds([])}
                  className="text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  Clear comparison
                </button>
              </div>
              <table className="w-full text-left text-xs border-collapse min-w-[540px]">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 pr-4">Dimension</th>
                    {comparedCareers.map((c) => (
                      <th key={c.id} className="py-2 pr-4 text-white font-semibold">
                        {c.title} ({c.matchScore}%)
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-slate-300">
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-slate-400">Key Skills Needed</td>
                    {comparedCareers.map((c) => (
                      <td key={c.id} className="py-2.5 pr-4">{c.skillsToDevelop.join(', ')}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-slate-400">Learning Path</td>
                    {comparedCareers.map((c) => (
                      <td key={c.id} className="py-2.5 pr-4">{c.learningRequirements}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-slate-400">Progression</td>
                    {comparedCareers.map((c) => (
                      <td key={c.id} className="py-2.5 pr-4">{c.progressionPath.join(' → ')}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
};
