import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  Compass,
  FileBadge2,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Map,
  Menu,
  Radar,
  Settings,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { useCareerOS } from '../context/CareerOSContext';
import type { AppRoute } from '../types/career';
import { BrandLogo } from './BrandLogo';
import { StatusBanners } from './StatusBanners';
import { computeLevelFromXP } from '../lib/readiness';

interface NavItem {
  id: AppRoute;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Command Center', icon: LayoutDashboard },
  { id: 'discovery', label: 'Career Discovery', icon: Compass },
  { id: 'roadmap', label: 'Smart Roadmap', icon: Map },
  { id: 'skills', label: 'Skill Development', icon: GraduationCap },
  { id: 'projects', label: 'Project Studio', icon: FolderKanban },
  { id: 'opportunities', label: 'Opportunity Radar', icon: Radar },
  { id: 'identity', label: 'Professional Identity', icon: FileBadge2 },
  { id: 'progress', label: 'Progress & XP', icon: Award },
  { id: 'settings', label: 'Personalisation', icon: Settings },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { route, navigate, authUser, state, logout, setOrbitOpen } = useCareerOS();
  const [mobileOpen, setMobileOpen] = useState(false);

  const levelInfo = computeLevelFromXP(state.progress.xp);

  const handleNav = (id: AppRoute) => {
    navigate(id);
    setMobileOpen(false);
  };

  const SidebarContent = (
    <div className="flex flex-col h-full">
      <div className="px-4 py-5 border-b border-slate-800/80 flex items-center justify-between">
        <button
          type="button"
          onClick={() => handleNav('dashboard')}
          className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
        >
          <BrandLogo size="md" />
        </button>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          aria-label="Close navigation menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Selected Career Pill */}
      <div className="px-4 pt-4">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
          <div className="text-[11px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
            Active Career Goal
          </div>
          {state.selectedCareer ? (
            <div className="mt-1 text-sm font-semibold text-white truncate">
              {state.selectedCareer.title}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => handleNav('discovery')}
              className="mt-1 text-xs text-cyan-300 hover:text-cyan-200 underline text-left"
            >
              Discover & select a career →
            </button>
          )}
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Primary Navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = route === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active
                  ? 'bg-gradient-to-r from-violet-600/30 via-blue-600/20 to-cyan-500/20 text-white border border-cyan-400/35 shadow-sm shadow-cyan-500/10'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60 border border-transparent'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-cyan-300' : 'text-slate-400'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}

        {!state.profile.onboardingCompleted && (
          <button
            type="button"
            onClick={() => handleNav('onboarding')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium mt-2 border ${
              route === 'onboarding'
                ? 'bg-violet-600/30 text-white border-violet-400/40'
                : 'text-violet-200 bg-violet-500/10 border-violet-500/25 hover:bg-violet-500/20'
            }`}
          >
            <UserCheck className="w-4 h-4 shrink-0 text-violet-300" />
            <span>Complete Onboarding</span>
          </button>
        )}
      </nav>

      {/* Bottom User & XP Card */}
      <div className="p-4 border-t border-slate-800/80 space-y-3">
        <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-300 font-medium">
              Lv.{levelInfo.level} · {levelInfo.title}
            </span>
            <span className="font-mono text-cyan-300">{state.progress.xp} XP</span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all"
              style={{ width: `${levelInfo.progressPercent}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 px-1">
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {state.profile.displayName || authUser?.displayName || 'Explorer'}
            </p>
            <p className="text-xs text-slate-400 truncate">
              {authUser?.mode === 'guest'
                ? 'Guest Session'
                : authUser?.email || 'CareerOS Member'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => void logout()}
            className="p-2 rounded-lg text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className={`min-h-screen bg-cosmic-mesh text-slate-100 flex ${
        state.preferences.reducedMotionOverride ? 'reduced-motion' : ''
      }`}
    >
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 border-r border-slate-800/80 bg-[#070b17]/90 backdrop-blur-xl sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-[#070b17] border-r border-slate-800 h-full z-10">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 border-b border-slate-800/70 bg-[#060914]/80 backdrop-blur-xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-800 bg-slate-900/70 text-slate-200 hover:text-white"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="lg:hidden">
              <BrandLogo size="sm" />
            </div>
            <div className="hidden sm:block text-sm text-slate-400">
              {NAV_ITEMS.find((n) => n.id === route)?.label || 'Onboarding'}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {authUser?.mode === 'guest' && (
              <button
                type="button"
                onClick={() => navigate('auth')}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-violet-400/35 bg-violet-500/15 px-3 py-1.5 text-xs font-medium text-violet-200 hover:bg-violet-500/25 transition-colors"
              >
                Save & Sync Account
              </button>
            )}
            <button
              type="button"
              onClick={() => setOrbitOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl glow-cta px-3.5 py-2 text-xs sm:text-sm font-semibold text-white cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Ask Orbit AI</span>
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto pb-28">
          <StatusBanners />
          {children}
        </main>
      </div>
    </div>
  );
};
