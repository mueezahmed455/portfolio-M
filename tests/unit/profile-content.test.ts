import { describe, expect, it } from 'vitest';
import { engineeringNotes } from '../../content/notes';
import {
  DISCIPLINES,
  experience,
  practiceAreas,
  profile,
  publicRepositories,
  skillGroups,
} from '../../content/profile';

describe('profile content integrity', () => {
  it('has unique project slugs, codes, and repo slugs', () => {
    const slugs = profile.projects.map((project) => project.slug);
    const codes = profile.projects.map((project) => project.code);
    const repoSlugs = profile.projects.map((project) =>
      project.repo.slug.toLowerCase()
    );

    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(codes).size).toBe(codes.length);
    expect(new Set(repoSlugs).size).toBe(repoSlugs.length);
  });

  it('gives every project a complete case-study body and valid diagram', () => {
    for (const project of profile.projects) {
      expect(project.stack.length).toBeGreaterThan(0);
      expect(project.facts.length).toBeGreaterThan(0);
      expect(project.problem.length).toBeGreaterThan(80);
      expect(project.architecture.length).toBeGreaterThan(80);
      expect(project.tradeoff.length).toBeGreaterThan(40);
      expect(project.scopeNote.length).toBeGreaterThan(40);
      expect(project.adr.decision.length).toBeGreaterThan(20);
      expect(project.adr.consequence.length).toBeGreaterThan(20);

      // Diagram integrity
      const nodeIds = new Set(project.diagram.nodes.map((node) => node.id));
      expect(project.diagram.nodes.length).toBeGreaterThanOrEqual(3);
      expect(project.diagram.edges.length).toBeGreaterThanOrEqual(2);
      for (const edge of project.diagram.edges) {
        expect(nodeIds.has(edge.from)).toBe(true);
        expect(nodeIds.has(edge.to)).toBe(true);
      }
    }
  });

  it('validates repository visibility provenance across public and private staged builds', () => {
    let publicCount = 0;
    let privateCount = 0;

    for (const project of profile.projects) {
      expect(project.repo.slug).toMatch(/^mueezahmed455\/[a-zA-Z0-9._-]+$/);

      if (project.repo.visibility === 'public') {
        publicCount += 1;
        expect(project.repo.href).toMatch(
          /^https:\/\/github\.com\/mueezahmed455\//
        );
      } else {
        privateCount += 1;
        expect(project.repo.href).toBeUndefined();
        expect(project.repo.note.length).toBeGreaterThan(15);
      }
    }

    expect(publicCount).toBe(50);
    expect(privateCount).toBe(7);
    expect(profile.projects.length).toBe(57);
  });

  it('validates engineering notes integrity and projectSlug references', () => {
    const projectSlugs = new Set(profile.projects.map((project) => project.slug));
    const noteSlugs = engineeringNotes.map((note) => note.slug);

    expect(engineeringNotes.length).toBeGreaterThanOrEqual(3);
    expect(new Set(noteSlugs).size).toBe(noteSlugs.length);

    for (const note of engineeringNotes) {
      expect(note.sections.length).toBeGreaterThan(0);
      expect(note.metrics.length).toBeGreaterThan(0);
      expect(note.repos.length).toBeGreaterThan(0);
      expect(projectSlugs.has(note.projectSlug)).toBe(true);
      for (const relatedSlug of note.relatedProjectSlugs ?? []) {
        expect(projectSlugs.has(relatedSlug)).toBe(true);
      }
      for (const repo of note.repos) {
        expect(repo.href).toMatch(/^https:\/\/github\.com\/mueezahmed455\//);
      }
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

  it('indexes unique public repositories with complete descriptions', () => {
    const hrefs = publicRepositories.map((repository) => repository.href);
    const projectSlugs = new Set(
      profile.projects.map((project) => project.slug)
    );

    expect(new Set(hrefs).size).toBe(hrefs.length);
    expect(publicRepositories.length).toBeGreaterThan(0);

    for (const repository of publicRepositories) {
      expect(repository.summary.length).toBeGreaterThan(80);
      expect(repository.stack.length).toBeGreaterThan(0);
      expect(repository.href).toMatch(
        /^https:\/\/github\.com\/mueezahmed455\//
      );

      if (repository.live) {
        expect(repository.live).toMatch(/^https:\/\//);
      }

      if (repository.caseStudy) {
        expect(projectSlugs.has(repository.caseStudy)).toBe(true);
      }
    }
  });

  it('keeps every experience entry evidence-backed', () => {
    const projectSlugs = new Set(
      profile.projects.map((project) => project.slug)
    );
    const ids = experience.map((entry) => entry.id);

    expect(new Set(ids).size).toBe(ids.length);
    expect(experience.length).toBeGreaterThan(0);

    for (const entry of experience) {
      expect(entry.summary.length).toBeGreaterThan(80);
      expect(entry.highlights.length).toBeGreaterThan(0);
      expect(entry.slugs.length).toBeGreaterThan(0);

      for (const slug of entry.slugs) {
        expect(projectSlugs.has(slug)).toBe(true);
      }
    }
  });

  it('keeps every skill group linked to real work', () => {
    const projectSlugs = new Set(
      profile.projects.map((project) => project.slug)
    );
    const ids = skillGroups.map((group) => group.id);

    expect(new Set(ids).size).toBe(ids.length);
    expect(skillGroups.length).toBeGreaterThan(0);

    for (const group of skillGroups) {
      expect(group.summary.length).toBeGreaterThan(40);
      expect(group.items.length).toBeGreaterThan(0);
      expect(group.slugs.length).toBeGreaterThan(0);

      for (const slug of group.slugs) {
        expect(projectSlugs.has(slug)).toBe(true);
      }
    }
  });
});
