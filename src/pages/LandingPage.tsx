import React from 'react';
import {
  ArrowRight,
  Award,
  Compass,
  FileBadge2,
  FolderKanban,
  GraduationCap,
  Map,
  Radar,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useCareerOS } from '../context/CareerOSContext';

const JOURNEY_STEPS = [
  { step: '01', title: 'Understand Yourself', desc: 'Adaptive onboarding for any stream—engineering, medical, commerce, arts, science, diploma, or career pivots.' },
  { step: '02', title: 'Discover Career Paths', desc: 'AI-powered analysis matches your strengths and ambitions to five deeply explained career tracks.' },
  { step: '03', title: 'Choose a Goal', desc: 'Compare roles side-by-side and lock in your primary career target.' },
  { step: '04', title: 'Follow Your Roadmap', desc: 'Realistic daily, weekly, and monthly milestones paced around your actual hours.' },
  { step: '05', title: 'Build Skills', desc: 'Adaptive lessons, practice exercises, and verified external resources.' },
  { step: '06', title: 'Create Projects', desc: 'Turn theory into practical portfolio artifacts with step-by-step guidance.' },
  { step: '07', title: 'Spot Opportunities', desc: 'Track internships, hackathons, scholarships, and workshops responsibly.' },
  { step: '08', title: 'Craft Your Identity', desc: 'Build honest resumes with PDF export, LinkedIn polish, and mock interview prep.' },
  { step: '09', title: 'Track Readiness', desc: 'Transparent readiness breakdown, streaks, and genuine milestone XP.' },
];

export const LandingPage: React.FC = () => {
  const { navigate, enterAsGuest, authUser, apiHealth } = useCareerOS();

  return (
    <div className="min-h-screen bg-cosmic-mesh text-slate-100 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-[#05070e]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <BrandLogo size="md" />
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">Modules</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#orbit-ai" className="hover:text-white transition-colors">Orbit AI</a>
            <a href="#journey" className="hover:text-white transition-colors">9-Step Journey</a>
          </nav>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={enterAsGuest}
              className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-xl border border-slate-700 bg-slate-900/60 text-xs sm:text-sm font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white transition-colors cursor-pointer"
            >
              Explore CareerOS
            </button>
            <button
              type="button"
              onClick={() => navigate(authUser ? 'dashboard' : 'auth')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl glow-cta text-xs sm:text-sm font-semibold text-white cursor-pointer"
            >
              <span>{authUser ? 'Open Workspace' : 'Get Started'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>
                CareerOS · Built for Students, Graduates & Career Switchers
                {apiHealth.geminiConfigured ? ' · Powered by Gemini AI' : ''}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
              Your Career.{' '}
              <span className="bg-gradient-to-r from-violet-400 via-sky-400 to-cyan-300 bg-clip-text text-transparent">
                Your Roadmap.
              </span>{' '}
              Your Future.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              CareerOS is your personal AI career ecosystem. Whether you are in engineering,
              medicine, commerce, arts, science, diploma programs, or pivoting fields, Orbit AI
              turns uncertainty into a clear, realistic plan—from career discovery to portfolio
              projects and interview readiness.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate(authUser ? 'dashboard' : 'auth')}
                className="inline-flex items-center gap-2 rounded-2xl glow-cta px-6 py-3.5 text-sm sm:text-base font-semibold text-white cursor-pointer"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={enterAsGuest}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm sm:text-base font-medium text-slate-100 hover:border-cyan-400/50 hover:bg-slate-800/80 transition-all cursor-pointer"
              >
                <span>Explore as Guest</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                No fabricated salaries or fake jobs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-cyan-400" />
                Adapts to all academic backgrounds
              </span>
            </div>
          </div>

          {/* Interactive Cinematic Orbit AI Showcase Card */}
          <div id="orbit-ai" className="lg:col-span-5">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none" />
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-violet-600 via-blue-500 to-cyan-400 opacity-80 blur-md animate-pulse" />
                  <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-violet-500 via-blue-500 to-cyan-300 border border-white/30 shadow-inner flex items-center justify-center">
                    <div className="w-5 h-5 rounded-full bg-white/80 blur-[1px]" />
                  </div>
                </div>
                <div>
                  <span className="text-xs uppercase tracking-widest text-cyan-300 font-semibold">
                    Meet Orbit AI
                  </span>
                  <h2 className="font-display text-xl font-bold text-white">
                    Your Floating Career Mentor
                  </h2>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-3.5 text-slate-300">
                  <span className="text-xs font-mono text-violet-300 block mb-1">You</span>
                  “I study B.Com and enjoy data analysis—what careers fit me with 8 hours/week to learn?”
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-violet-950/60 to-cyan-950/40 border border-cyan-500/30 p-3.5 text-slate-100">
                  <span className="text-xs font-mono text-cyan-300 block mb-1">Orbit AI</span>
                  “Your commerce foundation pairs strongly with{' '}
                  <strong className="text-white">FP&amp;A Analytics</strong> and{' '}
                  <strong className="text-white">Business Strategy</strong>. Let’s build an 8-hour/week
                  roadmap starting with spreadsheet modeling and one SaaS unit-economics case study.”
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 text-xs text-slate-300">
                <span className="px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700">Voice &amp; Text Chat</span>
                <span className="px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700">Draggable 3D Orb</span>
                <span className="px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700">Context-Aware</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Modules Grid */}
      <section id="features" className="py-16 border-t border-slate-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-3xl font-bold text-white">
              Eight Integrated Career Modules
            </h2>
            <p className="mt-2 text-slate-400">
              Every module shares one unified profile and progress engine—no disconnected mockups.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Compass, title: 'Career Discovery', desc: 'Top 5 personalized matches with clear rationale, progression paths, and side-by-side comparison.' },
              { icon: Map, title: 'Smart Roadmap', desc: 'Daily, weekly, and monthly milestones calibrated to your actual weekly availability.' },
              { icon: GraduationCap, title: 'Skill Development', desc: 'Adaptive AI explanations, mini-quizzes, and verified third-party learning resources.' },
              { icon: FolderKanban, title: 'Project Studio', desc: 'AI project ideas, step checklists, notes, and a clean portfolio showcase.' },
              { icon: Radar, title: 'Opportunity Radar', desc: 'Search internships, hackathons, fellowships, and track your applications honestly.' },
              { icon: FileBadge2, title: 'Professional Identity', desc: 'Resume builder with PDF export, LinkedIn optimization, and mock interview feedback.' },
              { icon: Award, title: 'Progress & Readiness', desc: 'Transparent readiness index breakdown, streaks, levels, and verified badges.' },
              { icon: Sparkles, title: 'Orbit AI Assistant', desc: 'Context-aware floating mentor with voice input, speech output, and confirmed actions.' },
            ].map((mod) => {
              const Icon = mod.icon;
              return (
                <div key={mod.title} className="glass-card rounded-2xl p-5 flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600/30 to-cyan-500/20 border border-cyan-400/25 flex items-center justify-center text-cyan-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{mod.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{mod.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works & 9-Step Journey */}
      <section id="how-it-works" className="py-16 border-t border-slate-800/70 bg-slate-950/40">
        <div id="journey" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl font-bold text-white">
                How CareerOS Works
              </h2>
              <p className="mt-2 text-slate-400 max-w-2xl">
                A complete 9-stage career operating system designed for clarity and steady momentum.
              </p>
            </div>
            <button
              type="button"
              onClick={enterAsGuest}
              className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer"
            >
              Try the full flow as Guest <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {JOURNEY_STEPS.map((item) => (
              <div key={item.step} className="glass-card rounded-2xl p-5">
                <span className="font-mono text-xs text-cyan-400">STEP {item.step}</span>
                <h3 className="font-display text-base font-semibold text-white mt-1">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800/80 bg-[#04060c] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <BrandLogo size="sm" />
            <p className="text-xs text-slate-400 mt-2">
              CareerOS — Personal AI Career Companion. Built for PromptWars x InTheLoop.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <button type="button" onClick={enterAsGuest} className="hover:text-white cursor-pointer">
              Guest Mode
            </button>
            <button type="button" onClick={() => navigate('auth')} className="hover:text-white cursor-pointer">
              Sign In / Register
            </button>
            <a
              href="https://github.com/mandativarshith1-hue/CareerOS"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              GitHub Repository
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
