import { describe, expect, it } from 'vitest';
import {
  DISCIPLINES,
  practiceAreas,
  profile,
} from '../../content/profile';

describe('profile content integrity', () => {
  it('has unique project slugs and codes', () => {
    const slugs = profile.projects.map((project) => project.slug);
    const codes = profile.projects.map((project) => project.code);

    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(codes).size).toBe(codes.length);
  });

  it('gives every project a complete case-study body', () => {
    for (const project of profile.projects) {
      expect(project.stack.length).toBeGreaterThan(0);
      expect(project.facts.length).toBeGreaterThan(0);
      expect(project.problem.length).toBeGreaterThan(80);
      expect(project.architecture.length).toBeGreaterThan(80);
      expect(project.tradeoff.length).toBeGreaterThan(40);
      expect(project.scopeNote.length).toBeGreaterThan(40);
      expect(project.adr.decision.length).toBeGreaterThan(20);
      expect(project.adr.consequence.length).toBeGreaterThan(20);
    }
  });

  it('covers every declared engineering track', () => {
    for (const discipline of DISCIPLINES) {
      expect(
        profile.projects.some((project) => project.discipline === discipline)
      ).toBe(true);
    }
  });

  it('only links practice areas to existing projects', () => {
    const slugs = new Set(profile.projects.map((project) => project.slug));

    for (const area of practiceAreas) {
      expect(area.slugs.length).toBeGreaterThan(0);
      expect(area.summary.length).toBeGreaterThan(40);

      for (const slug of area.slugs) {
        expect(slugs.has(slug)).toBe(true);
      }
    }
  });

  it('gives every live project an evidence link', () => {
    const liveProjects = profile.projects.filter((project) => project.live);

    expect(liveProjects.length).toBeGreaterThan(0);

    for (const project of liveProjects) {
      expect(project.links.length).toBeGreaterThan(0);
      expect(project.links.some((link) => link.href.startsWith('https://'))).toBe(
        true
      );
    }
  });
});
