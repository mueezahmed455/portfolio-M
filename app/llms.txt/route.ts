import {
  experience,
  practiceAreas,
  profile,
  skillGroups,
} from '@/content/profile';

export const dynamic = 'force-static';

export function GET() {
  const base = profile.siteUrl.replace(/\/$/, '');

  const lines = [
    `# ${profile.name} — ${profile.headline}`,
    '',
    `> ${profile.summary}`,
    '',
    `Canonical: ${base}`,
    `Contact: ${profile.email}`,
    `Phone: ${profile.phone}`,
    `Location: ${profile.location}`,
    `GitHub: ${profile.links.github}`,
    `LinkedIn: ${profile.links.linkedin}`,
    '',
    '## Selected systems',
    ...profile.projects.flatMap((project) => [
      `- ${project.name} [${project.discipline}; ${project.status}] — ${project.tagline}`,
      `  ${base}/projects/${project.slug}`,
      ...project.links.map((link) => `  ${link.label}: ${link.href}`),
    ]),
    '',
    '## Practice areas',
    ...practiceAreas.flatMap((area) => [
      `- ${area.title} — ${area.summary}`,
      ...area.slugs.map((slug) => `  ${base}/projects/${slug}`),
    ]),
    '',
    '## Experience',
    ...experience.flatMap((entry) => [
      `- ${entry.role} — ${entry.organization} (${entry.period})`,
      `  ${entry.summary}`,
      ...entry.highlights.map((highlight) => `  - ${highlight}`),
      ...entry.slugs.map((slug) => `  ${base}/projects/${slug}`),
    ]),
    '',
    '## Skills and tools',
    ...skillGroups.map(
      (group) => `- ${group.title}: ${group.items.join(', ')}`
    ),
    '',
    '## Research',
    '- SPECTRA-GNN: Independent research paper on fairness in temporal graph neural networks, using Lyapunov stability theory and spectral graph methods. Targeting IEEE TNNLS or FAccT. In revision following detailed lecturer feedback.',
    '',
    '## Education',
    `- ${profile.education.degree}, ${profile.education.institution} (${profile.education.period}). ${profile.education.coursework}`,
    '',
    '## Recognition',
    ...profile.recognition.map(
      (item) => `- ${item.title} — ${item.context}`
    ),
    '- Award project titles, categories and years are pending verification.',
    '',
    '## Content policy',
    '- Project stage, deployment status, source availability and research maturity are stated separately.',
    '- No performance figures are published without a reproducible source.',
    '- The contact channel is a direct mail link; there is no simulated contact form.',
    '',
    '## Machine-readable routes',
    `- ${base}/experience`,
    `- ${base}/shell`,
    `- ${base}/sitemap.xml`,
    `- ${base}/robots.txt`,
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
