import type {
  CareerDiscoveryResult,
  CareerRoadmap,
  InterviewFeedback,
  InterviewQuestion,
  OrbitMessage,
  SkillLesson,
  UserProfile,
} from '../types/career';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

async function postJson<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || `Request failed (${res.status})`);
  }
  return data as T;
}

export interface ApiHealthStatus {
  ok: boolean;
  geminiConfigured: boolean;
  model: string | null;
}

export async function fetchApiHealth(): Promise<ApiHealthStatus> {
  try {
    const res = await fetch(`${API_BASE}/api/health`);
    if (!res.ok) throw new Error('Health check failed');
    return (await res.json()) as ApiHealthStatus;
  } catch {
    return { ok: false, geminiConfigured: false, model: null };
  }
}

export function requestCareerDiscovery(profile: UserProfile) {
  return postJson<CareerDiscoveryResult>('/api/ai/career-discovery', profile);
}

export function requestCareerRoadmap(input: {
  careerTitle: string;
  hoursPerWeek: number;
  profile: UserProfile;
}) {
  return postJson<CareerRoadmap>('/api/ai/roadmap', input);
}

export function requestSkillLesson(input: {
  skillName: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  careerTitle?: string;
}) {
  return postJson<SkillLesson>('/api/ai/lesson', input);
}

export function requestProjectIdeas(input: {
  careerTitle: string;
  skills: string[];
  stream: string;
}) {
  return postJson<{
    sourceMode: 'gemini' | 'offline_preview';
    ideas: Array<{
      title: string;
      description: string;
      difficulty: 'beginner' | 'intermediate' | 'advanced';
      estimatedHours: number;
      requiredSkills: string[];
      techOrToolsStack: string[];
      steps: string[];
    }>;
  }>('/api/ai/project-ideas', input);
}

export function requestResumeAssist(input: {
  careerGoal: string;
  resume: Record<string, unknown>;
}) {
  return postJson<{
    sourceMode: 'gemini' | 'offline_preview';
    improvedSummary: string;
    linkedinHeadline: string;
    linkedinAbout: string;
    bulletTips: string[];
  }>('/api/ai/resume-assist', input);
}

export function requestInterviewQuestions(input: { careerTitle: string; level: string }) {
  return postJson<{
    sourceMode: 'gemini' | 'offline_preview';
    questions: InterviewQuestion[];
  }>('/api/ai/interview/questions', input);
}

export function requestInterviewEvaluation(input: {
  careerTitle: string;
  question: string;
  answer: string;
}) {
  return postJson<InterviewFeedback>('/api/ai/interview/evaluate', input);
}

export function requestOrbitChat(input: {
  message: string;
  history: Array<{ role: 'user' | 'assistant'; content: string }>;
  context: Record<string, unknown>;
}) {
  return postJson<{
    reply: string;
    sourceMode: 'gemini' | 'offline_preview';
    proposedAction?: OrbitMessage['proposedAction'];
  }>('/api/ai/orbit', input);
}
