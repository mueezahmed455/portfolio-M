import { describe, expect, it } from 'vitest';
import {
  STATUS_TARGETS,
  summarizeChecks,
  type ServiceCheck,
} from '../../lib/service-status';

function check(state: ServiceCheck['state']): ServiceCheck {
  return {
    id: state,
    label: state,
    url: 'https://example.com',
    detail: 'test',
    state,
    httpStatus: null,
    latencyMs: 10,
    note: null,
  };
}

describe('service status targets', () => {
  it('only points at real HTTPS endpoints with unique ids', () => {
    const ids = STATUS_TARGETS.map((target) => target.id);
    expect(new Set(ids).size).toBe(ids.length);
    STATUS_TARGETS.forEach((target) => {
      expect(target.url.startsWith('https://')).toBe(true);
      expect(target.label.length).toBeGreaterThan(0);
    });
  });

  it('summarizes each reachability state separately', () => {
    const summary = summarizeChecks([
      check('reachable'),
      check('reachable'),
      check('degraded'),
      check('unreachable'),
    ]);
    expect(summary).toEqual({
      reachable: 2,
      degraded: 1,
      unreachable: 1,
      total: 4,
    });
  });
});
