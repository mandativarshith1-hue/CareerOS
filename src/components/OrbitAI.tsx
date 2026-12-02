import React, { useEffect, useRef, useState } from 'react';
import { Check, Loader2, Send, Sparkles, Trash2, X } from 'lucide-react';
import { useCareerOS } from '../context/CareerOSContext';
import { requestOrbitChat } from '../lib/api';
import { loadOrbPosition, saveOrbPosition } from '../lib/storage';
import type { AppRoute, OrbitMessage } from '../types/career';

type OrbVisualState = 'idle' | 'thinking' | 'error';

export const OrbitAI: React.FC = () => {
  const {
    state,
    orbitOpen,
    setOrbitOpen,
    appendOrbitMessage,
    markOrbitActionExecuted,
    clearOrbitHistory,
    addCustomRoadmapTask,
    addProject,
    navigate,
  } = useCareerOS();

  const [input, setInput] = useState('');
  const [orbState, setOrbState] = useState<OrbVisualState>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number }>(() => {
    const saved = loadOrbPosition();
    if (saved) return saved;
    if (typeof window !== 'undefined') {
      return { x: Math.max(16, window.innerWidth - 88), y: Math.max(16, window.innerHeight - 92) };
    }
    return { x: 24, y: 24 };
  });

  const dragRef = useRef<{
    dragging: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({ dragging: false, moved: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  const listEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const clampToViewport = () => {
      setPos((prev) => ({
        x: Math.min(Math.max(12, prev.x), Math.max(12, window.innerWidth - 76)),
        y: Math.min(Math.max(12, prev.y), Math.max(12, window.innerHeight - 76)),
      }));
    };
    clampToViewport();
    window.addEventListener('resize', clampToViewport);
    return () => window.removeEventListener('resize', clampToViewport);
  }, []);

  useEffect(() => {
    if (orbitOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [orbitOpen, state.orbitHistory.length]);

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    dragRef.current = {
      dragging: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragRef.current.dragging) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragRef.current.moved = true;
    }
    const nextX = Math.min(Math.max(12, dragRef.current.origX + dx), window.innerWidth - 76);
    const nextY = Math.min(Math.max(12, dragRef.current.origY + dy), window.innerHeight - 76);
    setPos({ x: nextX, y: nextY });
  };

  const onPointerUp = () => {
    if (!dragRef.current.dragging) return;
    dragRef.current.dragging = false;
    if (dragRef.current.moved) {
      saveOrbPosition(pos);
    } else {
      setOrbitOpen(!orbitOpen);
    }
  };

  const sendMessage = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text || orbState === 'thinking') return;
    if (!textOverride) setInput('');
    setErrorMsg(null);

    const userMsg: OrbitMessage = {
      id: `msg-u-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    };
    appendOrbitMessage(userMsg);
    setOrbState('thinking');

    try {
      const pendingTasks = state.roadmap?.tasks.filter((t) => !t.completed) ?? [];
      const context = {
        displayName: state.profile.displayName || 'Explorer',
        educationLevel: state.profile.educationLevel,
        stream: state.profile.stream,
        interests: state.profile.interests,
        currentSkills: state.profile.currentSkills,
        hoursPerWeek: state.profile.hoursPerWeek,
        careerGoal: state.selectedCareer?.title || null,
        pendingTasksCount: pendingTasks.length,
        nextPendingTasks: pendingTasks.slice(0, 3).map((t) => t.title),
        projectsCount: state.projects.length,
      };

      const res = await requestOrbitChat({
        message: text,
        history: state.orbitHistory.slice(-8).map((m) => ({ role: m.role, content: m.content })),
        context,
      });

      const assistantMsg: OrbitMessage = {
        id: `msg-a-${Date.now()}`,
        role: 'assistant',
        content: res.reply,
        timestamp: new Date().toISOString(),
        sourceMode: res.sourceMode,
        proposedAction: res.proposedAction,
      };
      appendOrbitMessage(assistantMsg);
      setOrbState('idle');
    } catch (err) {
      setOrbState('error');
      setErrorMsg(err instanceof Error ? err.message : 'Orbit AI is temporarily unavailable.');
    }
  };

  const handleConfirmAction = (msg: OrbitMessage) => {
    if (!msg.proposedAction || msg.proposedAction.executed) return;
    const { type, payload } = msg.proposedAction;
    if (type === 'add_task') {
      addCustomRoadmapTask({
        title: String(payload.title || 'Orbit suggested task'),
        description: String(payload.description || ''),
        frequency:
          payload.frequency === 'daily' || payload.frequency === 'monthly'
            ? payload.frequency
            : 'weekly',
        estimatedMinutes: Number(payload.estimatedMinutes) || 30,
        skillTag: String(payload.skillTag || 'Focus'),
      });
    } else if (type === 'create_project') {
      addProject({
        title: String(payload.title || 'Orbit Suggested Project'),
        description: String(payload.description || 'Created with Orbit AI guidance.'),
        difficulty: 'beginner',
        estimatedHours: Number(payload.estimatedHours) || 8,
        requiredSkills: [],
        techOrToolsStack: [],
        steps: [{ id: 's1', title: 'Define scope and deliverables', done: false }],
        status: 'planned',
        notes: '',
        portfolioSummary: '',
      });
    } else if (type === 'navigate' && typeof payload.route === 'string') {
      navigate(payload.route as AppRoute);
    }
    markOrbitActionExecuted(msg.id);
  };

  const orbStatusLabel =
    orbState === 'thinking'
      ? 'Orbit AI is thinking'
      : orbState === 'error'
      ? 'Orbit AI error'
      : 'Orbit AI ready';

  return (
    <>
      {/* Draggable Floating Glowing Orb */}
      <button
        type="button"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
        aria-label={orbStatusLabel}
        title="Orbit AI — Click to chat or drag to reposition"
        className="fixed z-50 w-14 h-14 rounded-full flex items-center justify-center touch-none select-none cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
      >
        <span
          className={`absolute inset-0 rounded-full blur-md transition-all ${
            orbState === 'thinking'
              ? 'bg-cyan-400/75 scale-125 animate-pulse'
              : orbState === 'error'
              ? 'bg-rose-500/70 scale-110'
              : 'bg-gradient-to-tr from-violet-600 via-blue-500 to-cyan-400 opacity-80'
          }`}
        />
        <span className="relative w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 via-blue-600 to-cyan-300 border border-white/40 shadow-2xl flex items-center justify-center">
          {orbState === 'thinking' ? (
            <Loader2 className="w-5 h-5 text-white animate-spin" />
          ) : (
            <Sparkles className="w-5 h-5 text-white" />
          )}
        </span>
      </button>

      {/* Expandable Chat Panel */}
      {orbitOpen && (
        <div
          className="fixed bottom-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[75vh] glass-panel rounded-3xl flex flex-col overflow-hidden border border-cyan-400/35 shadow-2xl"
          role="dialog"
          aria-label="Orbit AI Career Assistant"
        >
          {/* Header */}
          <div className="px-4 py-3.5 border-b border-slate-800/90 flex items-center justify-between bg-slate-950/60">
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-full bg-cyan-400 shadow-sm shadow-cyan-400" />
              <div>
                <h2 className="font-display text-sm font-bold text-white">Orbit AI</h2>
                <p className="text-[11px] text-slate-400">
                  {state.selectedCareer
                    ? `Context: ${state.selectedCareer.title}`
                    : 'Personal Career Companion'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {state.orbitHistory.length > 0 && (
                <button
                  type="button"
                  onClick={clearOrbitHistory}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                  title="Clear conversation"
                  aria-label="Clear conversation"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOrbitOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                aria-label="Close Orbit AI"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[240px]">
            {state.orbitHistory.length === 0 && (
              <div className="space-y-3 text-xs text-slate-300">
                <p className="leading-relaxed">
                  Hi {state.profile.displayName || 'there'}! I&apos;m Orbit AI. Ask me about your
                  career matches, roadmap tasks, or what to focus on this week.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'What should I work on first today?',
                    'Explain my career match options',
                    'Suggest a realistic goal for this week',
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="text-left px-2.5 py-1.5 rounded-xl border border-slate-700 bg-slate-900/70 hover:border-cyan-400/50 text-[11px] text-cyan-200 cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {state.orbitHistory.map((msg) => (
              <div
                key={msg.id}
                className={`rounded-2xl p-3 text-xs leading-relaxed ${
                  msg.role === 'user'
                    ? 'ml-8 bg-violet-600/25 border border-violet-500/35 text-white'
                    : 'mr-4 bg-slate-900/85 border border-slate-800 text-slate-200'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.content}</div>
                {msg.role === 'assistant' && msg.sourceMode === 'offline_preview' && (
                  <div className="mt-1.5 text-[10px] text-amber-300">
                    Offline Preview Fallback (server GEMINI_API_KEY not set)
                  </div>
                )}
                {msg.proposedAction && (
                  <div className="mt-2.5 pt-2 border-t border-slate-800">
                    <button
                      type="button"
                      disabled={msg.proposedAction.executed}
                      onClick={() => handleConfirmAction(msg)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/20 border border-cyan-400/40 px-2.5 py-1 text-[11px] font-semibold text-cyan-200 hover:bg-cyan-500/30 disabled:opacity-60 cursor-pointer"
                    >
                      <Check className="w-3 h-3" />
                      {msg.proposedAction.executed
                        ? 'Action Applied'
                        : `Confirm: ${msg.proposedAction.label}`}
                    </button>
                  </div>
                )}
              </div>
            ))}

            {orbState === 'thinking' && (
              <div className="mr-8 rounded-2xl p-3 bg-slate-900/70 border border-slate-800 text-xs text-cyan-300 flex items-center gap-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Orbit AI is thinking...
              </div>
            )}

            {errorMsg && (
              <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-rose-200">
                {errorMsg}
              </div>
            )}
            <div ref={listEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage();
            }}
            className="p-3 border-t border-slate-800 bg-slate-950/70 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Orbit AI..."
              className="input-cosmic flex-1 px-3.5 py-2 text-xs"
            />
            <button
              type="submit"
              disabled={!input.trim() || orbState === 'thinking'}
              className="p-2.5 rounded-xl glow-cta text-white disabled:opacity-50 cursor-pointer"
              aria-label="Send message to Orbit AI"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
