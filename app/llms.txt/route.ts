import { engineeringNotes } from '@/content/notes';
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
    '## Engineering notes',
    ...engineeringNotes.flatMap((note) => [
      `- ${note.code} — ${note.title} (${note.date}, ${note.readTime})`,
      `  ${base}/notes/${note.slug}`,
      `  ${note.subtitle}`,
    ]),
    '',
    '## Curated systems',
    ...profile.projects.flatMap((project) => [
      `- ${project.name} [${project.discipline}; ${project.status}; repo:${project.repo.visibility} (${project.repo.slug})] — ${project.tagline}`,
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
    ]),
    '',
    '## Skills and tools',
    ...skillGroups.map(
      (group) => `- ${group.title}: ${group.items.join(', ')}`
    ),
    '',
    '## Education',
    `- ${profile.education.degree}, ${profile.education.institution} (${profile.education.period}). ${profile.education.coursework}`,
    '',
    '## Recognition',
    ...profile.recognition.map(
      (item) => `- ${item.title} — ${item.context}`
    ),
    '',
    '## Machine-readable routes',
    `- ${base}/projects`,
    `- ${base}/notes`,
    `- ${base}/experience`,
    `- ${base}/cv`,
    `- ${base}/shell`,
    `- ${base}/api/github`,
    `- ${base}/api/status`,
    `- ${base}/sitemap.xml`,
    `- ${base}/robots.txt`,
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
