import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  extractJsonObject,
  sanitizeStringArray,
  sanitizeText,
  validateCareerDiscoveryPayload,
  validateRoadmapPayload,
} from './validation.ts';
import {
  buildFallbackCareerDiscovery,
  buildFallbackOrbitReply,
  buildFallbackRoadmap,
} from './fallbackEngine.ts';

describe('CareerOS server validation & fallback integrity', () => {
  it('sanitizes text and arrays safely', () => {
    assert.equal(sanitizeText('  hello\u0000world  ', 20), 'hello world');
    assert.deepEqual(sanitizeStringArray(['  A ', '', 'B']), ['A', 'B']);
  });

  it('extracts JSON from fenced markdown blocks', () => {
    const parsed = extractJsonObject('```json\n{"ok":true,"count":5}\n```') as {
      ok: boolean;
      count: number;
    };
    assert.equal(parsed.ok, true);
    assert.equal(parsed.count, 5);
  });

  it('produces valid offline preview career discovery and roadmap payloads', () => {
    const discovery = buildFallbackCareerDiscovery({
      displayName: 'Alex',
      stream: 'commerce_finance',
      interests: ['Financial Analysis'],
      hoursPerWeek: 10,
    });
    assert.equal(discovery.sourceMode, 'offline_preview');
    assert.equal(discovery.recommendations.length, 5);
    assert.equal(validateCareerDiscoveryPayload(discovery), true);

    const roadmap = buildFallbackRoadmap('FP&A Analyst', 10);
    assert.equal(roadmap.sourceMode, 'offline_preview');
    assert.equal(validateRoadmapPayload(roadmap), true);

    const orbit = buildFallbackOrbitReply('Next step?', {
      displayName: 'Alex',
      careerGoal: 'FP&A Analyst',
      pendingTasksCount: 4,
    });
    assert.equal(orbit.sourceMode, 'offline_preview');
    assert.match(orbit.reply, /Offline Preview/);
  });
});
