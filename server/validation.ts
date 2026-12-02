export function sanitizeText(value: unknown, maxLen = 1000): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export function sanitizeStringArray(value: unknown, maxItems = 15, maxItemLen = 80): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => sanitizeText(item, maxItemLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

export function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, Math.round(num)));
}

export function extractJsonObject(raw: string): unknown {
  const trimmed = raw.trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenced && fenced[1]) {
      return JSON.parse(fenced[1].trim());
    }
    const firstBrace = trimmed.indexOf('{');
    const lastBrace = trimmed.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(trimmed.slice(firstBrace, lastBrace + 1));
    }
    throw new Error('Could not parse JSON object from AI response');
  }
}

export function validateCareerDiscoveryPayload(data: unknown): boolean {
  if (!data || typeof data !== 'object') return false;
  const obj = data as Record<string, unknown>;
  if (typeof obj.analysisSummary !== 'string' || !Array.isArray(obj.recommendations)) return false;
  if (obj.recommendations.length === 0) return false;
  return obj.recommendations.every(
    (rec) =>
      rec &&
      typeof rec === 'object' &&
      typeof (rec as Record<string, unknown>).title === 'string' &&
      typeof (rec as Record<string, unknown>).whyItMatches === 'string'
  );
}

export function validateRoadmapPayload(data: unknown): boolean {
  if (!data || typeof data !== 'object') return false;
  const obj = data as Record<string, unknown>;
  return (
    typeof obj.overview === 'string' &&
    Array.isArray(obj.milestones) &&
    obj.milestones.length > 0 &&
    Array.isArray(obj.tasks) &&
    obj.tasks.length > 0
  );
}
