import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  Compass,
  Flame,
  FolderKanban,
  GraduationCap,
  Map,
  Radar,
  Sparkles,
} from 'lucide-react';
import { useCareerOS } from '../context/CareerOSContext';
import { CURATED_OPPORTUNITIES } from '../lib/defaults';
import { computeCareerReadiness, computeLevelFromXP } from '../lib/readiness';

import type { AppRoute } from '../types/career';

export const DashboardPage: React.FC = () => {
  const { state, navigate, toggleRoadmapTask, setOrbitOpen } = useCareerOS();

  const readiness = computeCareerReadiness(state);
  const levelInfo = computeLevelFromXP(state.progress.xp);
  const tasks = state.roadmap?.tasks ?? [];
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = tasks.filter((t) => !t.completed).slice(0, 4);
  const unlockedBadges = state.progress.badges.filter((b) => Boolean(b.unlockedAt));
  const activeProjects = state.projects.filter((p) => p.status !== 'completed');

  const recommendedOpps = CURATED_OPPORTUNITIES.filter((opp) =>
    opp.streams.includes(state.profile.stream)
  ).slice(0, 2);

  // Next recommended action logic
  let nextAction: { title: string; desc: string; cta: string; route: AppRoute } = {
    title: 'Complete Guided Onboarding',
    desc: 'Tell CareerOS about your education, interests, and weekly hours so Orbit AI can tailor everything.',
    cta: 'Start Onboarding',
    route: 'onboarding',
  };
  if (state.profile.onboardingCompleted && !state.selectedCareer) {
    nextAction = {
      title: 'Discover & Choose Your Career Goal',
      desc: 'Run AI Career Discovery to compare your top 5 personalized career matches.',
      cta: 'Open Career Discovery',
      route: 'discovery',
    };
  } else if (state.selectedCareer && !state.roadmap) {
    nextAction = {
      title: `Generate Roadmap for ${state.selectedCareer.title}`,
      desc: 'Turn your selected goal into realistic daily, weekly, and monthly milestones.',
      cta: 'Build Smart Roadmap',
      route: 'roadmap',
    };
  } else if (pendingTasks.length > 0) {
    nextAction = {
      title: `Next Task: ${pendingTasks[0].title}`,
      desc: `${pendingTasks[0].estimatedMinutes} min · ${pendingTasks[0].phase}`,
      cta: 'View Roadmap',
      route: 'roadmap',
    };
  }

  return (
    <div className="space-y-6">
      {/* Welcome & Next Action Banner */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-violet-600/15 blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-300">
              <span>Career Command Center</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1 text-amber-300">
                <Flame className="w-3.5 h-3.5" /> {state.progress.streakDays}d streak
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Welcome, {state.profile.displayName || 'Explorer'}
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl">
              {state.selectedCareer
                ? `Active target: ${state.selectedCareer.title} · Calibrated for ${state.profile.hoursPerWeek} hrs/week.`
                : 'Your personal career workspace is ready. Follow the next recommended step below to unlock your roadmap.'}
            </p>
          </div>

          <div className="rounded-2xl border border-cyan-400/30 bg-slate-900/80 p-4 lg:max-w-sm w-full space-y-2.5">
            <div className="text-[11px] uppercase tracking-wider text-cyan-300 font-semibold">
              Next Recommended Action
            </div>
            <div className="text-sm font-semibold text-white">{nextAction.title}</div>
            <p className="text-xs text-slate-400">{nextAction.desc}</p>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => navigate(nextAction.route)}
                className="inline-flex items-center gap-1.5 rounded-xl glow-cta px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                {nextAction.cta}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOrbitOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Ask Orbit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Brand-new user guided checklist if not yet onboarded */}
      {!state.profile.onboardingCompleted && (
        <div className="glass-card rounded-2xl p-5 border-violet-500/35 bg-violet-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Compass className="w-6 h-6 text-violet-300 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-base font-semibold text-white">
                New to CareerOS? Start with 2-minute Guided Onboarding
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                Instead of staring at empty charts, calibrate your background so Career Discovery
                and Orbit AI give specific guidance.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('onboarding')}
            className="shrink-0 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            Launch Onboarding
          </button>
        </div>
      )}

      {/* Top Metrics Row */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => navigate('progress')}
          className="glass-card rounded-2xl p-5 text-left cursor-pointer"
        >
          <div className="text-xs text-slate-400">Career Readiness Index</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-white">
              {readiness.totalScore}%
            </span>
            <span className="text-xs text-cyan-300">transparent score</span>
          </div>
          <div className="mt-3 h-1.5 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-cyan-400"
              style={{ width: `${readiness.totalScore}%` }}
            />
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate('roadmap')}
          className="glass-card rounded-2xl p-5 text-left cursor-pointer"
        >
          <div className="text-xs text-slate-400 flex items-center justify-between">
            <span>Roadmap Progress</span>
            <Map className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="mt-2 font-display text-3xl font-bold text-white">
            {tasks.length > 0 ? `${completedTasks}/${tasks.length}` : '—'}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {tasks.length > 0 ? 'Tasks completed' : 'Generate your roadmap'}
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate('skills')}
          className="glass-card rounded-2xl p-5 text-left cursor-pointer"
        >
          <div className="text-xs text-slate-400 flex items-center justify-between">
            <span>Tracked Skills</span>
            <GraduationCap className="w-4 h-4 text-violet-400" />
          </div>
          <div className="mt-2 font-display text-3xl font-bold text-white">
            {state.skills.length}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {state.skills.filter((s) => s.lessonsCompleted > 0).length} practiced
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate('progress')}
          className="glass-card rounded-2xl p-5 text-left cursor-pointer"
        >
          <div className="text-xs text-slate-400 flex items-center justify-between">
            <span>Level &amp; XP</span>
            <Award className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-2 font-display text-3xl font-bold text-white">
            Lv.{levelInfo.level}
          </div>
          <div className="text-xs text-cyan-300 mt-1">
            {state.progress.xp} XP · {unlockedBadges.length} badges
          </div>
        </button>
      </div>

      {/* Main Two-Column Grid */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left: Today's Tasks & Active Projects */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold text-white">
                Today&apos;s Focus Tasks
              </h2>
              <button
                type="button"
                onClick={() => navigate('roadmap')}
                className="text-xs text-cyan-300 hover:underline cursor-pointer"
              >
                Open full roadmap →
              </button>
            </div>

            {pendingTasks.length > 0 ? (
              <div className="space-y-2.5">
                {pendingTasks.map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => toggleRoadmapTask(task.id)}
                    className="w-full flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-cyan-400/40 p-3.5 text-left transition-colors cursor-pointer"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white">{task.title}</div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {task.frequency} · {task.estimatedMinutes} min · +{task.xpReward} XP
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-800 p-6 text-center space-y-2">
                <p className="text-sm text-slate-300">No pending roadmap tasks yet.</p>
                <button
                  type="button"
                  onClick={() => navigate(state.selectedCareer ? 'roadmap' : 'discovery')}
                  className="text-xs font-semibold text-cyan-300 hover:underline cursor-pointer"
                >
                  {state.selectedCareer ? 'Generate your roadmap →' : 'Choose a career goal first →'}
                </button>
              </div>
            )}
          </div>

          {/* Active Projects */}
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold text-white flex items-center gap-2">
                <FolderKanban className="w-5 h-5 text-violet-400" />
                Active Projects
              </h2>
              <button
                type="button"
                onClick={() => navigate('projects')}
                className="text-xs text-cyan-300 hover:underline cursor-pointer"
              >
                Open Project Studio →
              </button>
            </div>
            {activeProjects.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-3">
                {activeProjects.slice(0, 2).map((proj) => {
                  const doneCount = proj.steps.filter((s) => s.done).length;
                  return (
                    <div
                      key={proj.id}
                      className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-white truncate">{proj.title}</span>
                        <span className="text-[10px] uppercase px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-200">
                          {proj.status.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-2">{proj.description}</p>
                      <div className="text-[11px] text-cyan-300">
                        {doneCount}/{proj.steps.length} steps complete
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-800 p-5 text-center space-y-2">
                <p className="text-sm text-slate-300">No active portfolio projects yet.</p>
                <button
                  type="button"
                  onClick={() => navigate('projects')}
                  className="text-xs font-semibold text-cyan-300 hover:underline cursor-pointer"
                >
                  Generate AI project ideas →
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Weekly Activity, Opportunities, Achievements */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <h2 className="font-display text-lg font-semibold text-white mb-4">
              Weekly Activity
            </h2>
            <div className="grid grid-cols-7 gap-2 items-end h-28 pt-2">
              {state.progress.weeklyActivity.map((item) => {
                const heightPct = Math.min(100, Math.max(12, item.actions * 25));
                return (
                  <div key={item.day} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <div
                      className="w-full max-w-[26px] rounded-t-lg bg-gradient-to-t from-violet-600/80 to-cyan-400/90 transition-all"
                      style={{ height: `${item.actions === 0 ? 10 : heightPct}%` }}
                      title={`${item.day}: ${item.actions} tracked actions`}
                    />
                    <span className="text-[11px] font-mono text-slate-400">{item.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-lg font-semibold text-white flex items-center gap-2">
                <Radar className="w-4 h-4 text-cyan-400" />
                Opportunity Radar
              </h2>
              <button
                type="button"
                onClick={() => navigate('opportunities')}
                className="text-xs text-cyan-300 hover:underline cursor-pointer"
              >
                Explore all →
              </button>
            </div>
            <div className="space-y-2.5">
              {recommendedOpps.map((opp) => (
                <div
                  key={opp.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">{opp.title}</span>
                    <span className="text-[10px] uppercase px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                      {opp.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">{opp.organization} · {opp.location}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-lg font-semibold text-white">
                Recent Achievements
              </h2>
              <button
                type="button"
                onClick={() => navigate('progress')}
                className="text-xs text-cyan-300 hover:underline cursor-pointer"
              >
                All badges →
              </button>
            </div>
            {unlockedBadges.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {unlockedBadges.map((b) => (
                  <span
                    key={b.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs text-amber-200"
                  >
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    {b.title}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                Complete onboarding, select a career, or finish a task to unlock your first badge.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
