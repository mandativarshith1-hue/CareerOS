import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ExternalLink,
  FileBadge2,
  FolderKanban,
  GraduationCap,
  Info,
  Plus,
  Radar,
  Settings,
  Trash2,
} from 'lucide-react';
import { useCareerOS } from '../context/CareerOSContext';
import { CURATED_OPPORTUNITIES, VERIFIED_LEARNING_HUBS } from '../lib/defaults';
import { computeCareerReadiness, computeLevelFromXP } from '../lib/readiness';
import type { ApplicationStatus } from '../types/career';

export const SkillsPage: React.FC = () => {
  const { state, upsertSkill, navigate } = useCareerOS();
  const [newSkill, setNewSkill] = useState('');
  const hubs = VERIFIED_LEARNING_HUBS[state.profile.stream] ?? VERIFIED_LEARNING_HUBS.engineering_tech;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.trim()) return;
    upsertSkill(newSkill.trim(), state.selectedCareer?.title || 'Core', 'beginner', 20, false);
    setNewSkill('');
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-300 flex items-center gap-1.5">
            <GraduationCap className="w-4 h-4" /> Skill Development (MVP Preview)
          </span>
          <h1 className="font-display text-2xl font-bold text-white mt-1">Tracked Skills &amp; Resources</h1>
          <p className="text-xs text-slate-400 mt-1">
            Interactive AI lessons &amp; quizzes are planned for post-MVP; track target skills and use verified third-party hubs below.
          </p>
        </div>
        {!state.selectedCareer && (
          <button
            type="button"
            onClick={() => navigate('discovery')}
            className="rounded-xl border border-cyan-400/40 px-4 py-2 text-xs font-semibold text-cyan-200 cursor-pointer"
          >
            Pick a Career Goal →
          </button>
        )}
      </div>

      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          type="text"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          placeholder="Add a skill to track (e.g., SQL, Clinical Documentation, Figma)..."
          className="input-cosmic flex-1 px-4 py-2.5 text-sm"
        />
        <button type="submit" className="glow-cta rounded-xl px-4 py-2.5 text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer">
          <Plus className="w-4 h-4" /> Track Skill
        </button>
      </form>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {state.skills.map((s) => (
          <div key={s.id} className="glass-card rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-sm text-white">{s.name}</span>
              <span className="text-[11px] font-mono text-cyan-300">{s.progress}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-violet-500 to-cyan-400" style={{ width: `${s.progress}%` }} />
            </div>
            <button
              type="button"
              onClick={() => upsertSkill(s.name, s.category, s.level, 15, false)}
              className="text-xs text-cyan-300 hover:underline cursor-pointer"
            >
              Log practice (+15%)
            </button>
          </div>
        ))}
      </div>

      <div className="glass-panel rounded-2xl p-5 space-y-3">
        <h2 className="font-display text-base font-semibold text-white">Verified External Learning Hubs</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          {hubs.map((hub) => (
            <a
              key={hub.url}
              href={hub.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-slate-800 bg-slate-900/60 hover:border-cyan-400/40 p-3.5 flex items-center justify-between gap-2 text-xs"
            >
              <div>
                <div className="font-semibold text-white">{hub.title}</div>
                <div className="text-slate-400">{hub.provider}</div>
              </div>
              <ExternalLink className="w-4 h-4 text-cyan-400 shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ProjectsPage: React.FC = () => {
  const { state, addProject, updateProject, deleteProject } = useCareerOS();
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addProject({
      title: title.trim(),
      description: desc.trim() || `Hands-on portfolio project for ${state.selectedCareer?.title || 'career growth'}.`,
      difficulty: 'beginner',
      estimatedHours: 8,
      requiredSkills: state.selectedCareer?.skillsToDevelop.slice(0, 3) || [],
      techOrToolsStack: [],
      steps: [{ id: 'step-1', title: 'Define project scope & complete MVP', done: false }],
      status: 'in_progress',
      notes: '',
      portfolioSummary: '',
    });
    setTitle('');
    setDesc('');
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-300 flex items-center gap-1.5">
          <FolderKanban className="w-4 h-4" /> Project Studio (MVP Tracker)
        </span>
        <h1 className="font-display text-2xl font-bold text-white mt-1">Portfolio Projects</h1>
        <p className="text-xs text-slate-400 mt-1">
          Create and track practical projects locally. Full AI project breakdown &amp; code review workflows are coming soon.
        </p>
      </div>

      <form onSubmit={handleCreate} className="glass-card rounded-2xl p-5 grid sm:grid-cols-3 gap-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Project title..."
          className="input-cosmic px-3.5 py-2 text-sm"
        />
        <input
          type="text"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Short goal or deliverable..."
          className="input-cosmic px-3.5 py-2 text-sm"
        />
        <button type="submit" className="glow-cta rounded-xl px-4 py-2 text-xs font-semibold text-white cursor-pointer">
          + Add Project
        </button>
      </form>

      <div className="grid sm:grid-cols-2 gap-4">
        {state.projects.length === 0 ? (
          <div className="sm:col-span-2 rounded-2xl border border-dashed border-slate-800 p-8 text-center text-sm text-slate-400">
            No projects added yet. Add your first practical project above.
          </div>
        ) : (
          state.projects.map((p) => (
            <div key={p.id} className="glass-card rounded-2xl p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-display text-base font-semibold text-white">{p.title}</h2>
                <button
                  type="button"
                  onClick={() => deleteProject(p.id)}
                  className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
                  aria-label="Delete project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-400">{p.description}</p>
              <div className="flex items-center gap-2 pt-1">
                {(['planned', 'in_progress', 'completed'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => updateProject(p.id, { status: st })}
                    className={`px-2.5 py-1 rounded-lg text-[11px] capitalize border cursor-pointer ${
                      p.status === st
                        ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                        : 'border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {st.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export const OpportunitiesPage: React.FC = () => {
  const { state, updateOpportunityStatus } = useCareerOS();
  // Show ONLY verified official portals in MVP (never fake job listings)
  const verifiedPortals = CURATED_OPPORTUNITIES.filter((o) => !o.isExampleListing);

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 space-y-2">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-300 flex items-center gap-1.5">
          <Radar className="w-4 h-4" /> Opportunity Radar (Official Portals)
        </span>
        <h1 className="font-display text-2xl font-bold text-white">Verified Career &amp; Learning Portals</h1>
        <p className="text-xs text-slate-400 flex items-center gap-2">
          <Info className="w-4 h-4 text-cyan-400 shrink-0" />
          Live external job-feed integration is coming soon. Below are verified official portals—no fabricated listings or deadlines.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {verifiedPortals.map((opp) => {
          const status = state.savedOpportunities[opp.id]?.status || 'none';
          return (
            <div key={opp.id} className="glass-card rounded-2xl p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 text-cyan-300">
                    {opp.category}
                  </span>
                  <h2 className="font-display text-base font-semibold text-white mt-1.5">{opp.title}</h2>
                  <div className="text-xs text-slate-400">{opp.organization} · {opp.location}</div>
                </div>
                <a
                  href={opp.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg border border-slate-700 text-cyan-300 hover:bg-slate-800"
                  title="Visit official portal"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
              <p className="text-xs text-slate-300">{opp.summary}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                <span className="text-[11px] text-slate-500">Source: {opp.sourceName}</span>
                <select
                  value={status}
                  onChange={(e) => updateOpportunityStatus(opp.id, e.target.value as ApplicationStatus)}
                  className="input-cosmic px-2.5 py-1 text-xs"
                >
                  <option value="none">Not tracked</option>
                  <option value="interested">Interested</option>
                  <option value="applied">Applied</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const IdentityPage: React.FC = () => {
  const { state, updateResume } = useCareerOS();
  const [headline, setHeadline] = useState(state.resume.headline);
  const [summary, setSummary] = useState(state.resume.summary);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateResume({
      fullName: state.profile.displayName || state.resume.fullName,
      headline,
      summary,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-300 flex items-center gap-1.5">
          <FileBadge2 className="w-4 h-4" /> Professional Identity (MVP Draft)
        </span>
        <h1 className="font-display text-2xl font-bold text-white mt-1">Profile Summary &amp; Resume Draft</h1>
        <p className="text-xs text-slate-400 mt-1">
          Save your headline and summary locally. Full PDF export, LinkedIn audit, and Mock Interview studio are coming soon.
        </p>
      </div>

      <form onSubmit={handleSave} className="glass-panel rounded-3xl p-6 space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Professional Headline</label>
          <input
            type="text"
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            placeholder={
              state.selectedCareer
                ? `Aspiring ${state.selectedCareer.title}`
                : 'e.g. Undergraduate exploring Applied Data Analytics'
            }
            className="input-cosmic w-full px-4 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Resume / Portfolio Summary</label>
          <textarea
            rows={4}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Summarize your real coursework, strengths, and career direction..."
            className="input-cosmic w-full px-4 py-2.5 text-sm"
          />
        </div>
        <div className="flex items-center gap-3">
          <button type="submit" className="glow-cta rounded-xl px-5 py-2.5 text-xs font-semibold text-white cursor-pointer">
            Save Draft
          </button>
          {savedNotice && <span className="text-xs text-emerald-300">Saved locally!</span>}
        </div>
      </form>
    </div>
  );
};

export const ProgressPage: React.FC = () => {
  const { state } = useCareerOS();
  const readiness = computeCareerReadiness(state);
  const levelInfo = computeLevelFromXP(state.progress.xp);

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-300 flex items-center gap-1.5">
            <Award className="w-4 h-4" /> Progress &amp; Readiness (MVP)
          </span>
          <h1 className="font-display text-2xl font-bold text-white mt-1">
            Readiness Index: {readiness.totalScore}%
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Transparent score computed from your real CareerOS milestones—not a hiring guarantee.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-5 py-3 text-right">
          <div className="text-xs text-slate-400">Level {levelInfo.level} · {levelInfo.title}</div>
          <div className="font-mono text-xl font-bold text-cyan-300">{state.progress.xp} XP</div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {readiness.factors.map((f) => (
          <div key={f.label} className="glass-card rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white">{f.label}</span>
              <span className="font-mono text-cyan-300">{f.score}/{f.maxScore}</span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet-500 to-cyan-400"
                style={{ width: `${Math.round((f.score / f.maxScore) * 100)}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400">{f.detail}</p>
          </div>
        ))}
      </div>

      <div className="glass-panel rounded-2xl p-6 space-y-3">
        <h2 className="font-display text-base font-semibold text-white">Milestone Badges</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          {state.progress.badges.map((b) => (
            <div
              key={b.id}
              className={`rounded-xl border p-3.5 text-xs ${
                b.unlockedAt
                  ? 'border-amber-400/35 bg-amber-500/10 text-amber-100'
                  : 'border-slate-800 bg-slate-900/50 text-slate-500'
              }`}
            >
              <div className="font-semibold flex items-center gap-1.5">
                {b.unlockedAt && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />}
                {b.title}
              </div>
              <p className="mt-1 opacity-80">{b.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const SettingsPage: React.FC = () => {
  const { state, authUser, updatePreferences, resetAllUserData, logout, navigate } = useCareerOS();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="glass-panel rounded-3xl p-6">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-300 flex items-center gap-1.5">
          <Settings className="w-4 h-4" /> Personalisation &amp; Account
        </span>
        <h1 className="font-display text-2xl font-bold text-white mt-1">Settings</h1>
      </div>

      <div className="glass-panel rounded-2xl p-6 space-y-4 text-sm">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium text-white">Profile &amp; Onboarding</div>
            <div className="text-xs text-slate-400">
              {state.profile.displayName || 'Explorer'} · {state.profile.hoursPerWeek} hrs/week
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('onboarding')}
            className="rounded-xl border border-slate-700 px-3.5 py-2 text-xs text-slate-200 hover:bg-slate-800 cursor-pointer"
          >
            Edit Onboarding
          </button>
        </div>

        <label className="flex items-center justify-between gap-4 pt-3 border-t border-slate-800 cursor-pointer">
          <div>
            <div className="font-medium text-white">Save Orbit AI Conversation History</div>
            <div className="text-xs text-slate-400">Store chat messages in your workspace</div>
          </div>
          <input
            type="checkbox"
            checked={state.preferences.saveOrbitHistory}
            onChange={(e) => updatePreferences({ saveOrbitHistory: e.target.checked })}
            className="accent-cyan-400 w-4 h-4"
          />
        </label>

        <label className="flex items-center justify-between gap-4 pt-3 border-t border-slate-800 cursor-pointer">
          <div>
            <div className="font-medium text-white">Reduce Motion</div>
            <div className="text-xs text-slate-400">Minimize animations across the interface</div>
          </div>
          <input
            type="checkbox"
            checked={state.preferences.reducedMotionOverride}
            onChange={(e) => updatePreferences({ reducedMotionOverride: e.target.checked })}
            className="accent-cyan-400 w-4 h-4"
          />
        </label>
      </div>

      <div className="glass-panel rounded-2xl p-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-sm font-medium text-white">
            Session: {authUser?.mode === 'guest' ? 'Guest Browser Session' : authUser?.email || 'Local Account'}
          </div>
          <div className="text-xs text-slate-400">Reset local data or sign out cleanly.</div>
        </div>
        <div className="flex items-center gap-2">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="rounded-xl border border-rose-500/40 px-3.5 py-2 text-xs text-rose-300 hover:bg-rose-500/10 cursor-pointer"
            >
              Reset Data
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                void resetAllUserData();
                setConfirmReset(false);
              }}
              className="rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Confirm Reset
            </button>
          )}
          <button
            type="button"
            onClick={() => void logout()}
            className="rounded-xl border border-slate-700 px-3.5 py-2 text-xs text-slate-200 hover:bg-slate-800 cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};
