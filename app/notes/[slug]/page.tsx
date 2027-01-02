import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { engineeringNotes, getNoteBySlug } from '@/content/notes';
import { profile } from '@/content/profile';

export function generateStaticParams() {
  return engineeringNotes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    return { title: 'Note not found' };
  }

  return {
    title: note.title,
    description: note.subtitle,
    alternates: {
      canonical: `/notes/${note.slug}`,
    },
    openGraph: {
      title: note.title,
      description: note.subtitle,
      type: 'article',
      publishedTime: note.date,
    },
  };
}

export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) notFound();

  const noteIndex = engineeringNotes.findIndex((item) => item.slug === note.slug);
  const nextNote = engineeringNotes[(noteIndex + 1) % engineeringNotes.length];

  const relatedSlugs = [
    note.projectSlug,
    ...(note.relatedProjectSlugs ?? []),
  ];
  const relatedProjects = relatedSlugs
    .map((projSlug) => profile.projects.find((item) => item.slug === projSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <main id="main-content" className="shell py-12 md:py-16">
      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.1em]">
        <Link
          href="/notes"
          className="inline-flex items-center gap-2 text-zinc-500 transition-colors hover:text-zinc-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All engineering notes
        </Link>
        <span className="tick text-zinc-500">
          {note.code} · {note.date} · {note.readTime}
        </span>
      </div>

      <article className="mx-auto mt-8 max-w-[820px]">
        <header className="border-b border-white/[0.08] pb-8">
          <p className="mono-label text-signal">{note.category}</p>
          <h1 className="mt-3 font-display text-3xl font-medium tracking-[-0.04em] text-zinc-50 sm:text-4xl md:text-[42px] md:leading-[1.12]">
            {note.title}
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-zinc-400">
            {note.subtitle}
          </p>

          <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {note.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-[3px] border border-white/[0.08] bg-[#101114] px-3 py-2.5"
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
                  {metric.label}
                </p>
                <p className="tick mt-1 font-mono text-[12px] font-medium text-zinc-100">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {note.repos.map((repo) => (
              <a
                key={repo.href}
                href={repo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[3px] border border-white/[0.14] bg-[#101114] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-200 transition-colors hover:border-signal/60 hover:text-signal"
              >
                {repo.label}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
            {relatedProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 rounded-[3px] border border-white/[0.09] bg-[#0a0a0c] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-400 transition-colors hover:border-white/25 hover:text-zinc-100"
              >
                {project.code} · {project.name}
              </Link>
            ))}
          </div>
        </header>

        <div className="mt-8 space-y-10">
          {note.sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2 className="font-display text-xl font-medium tracking-[-0.03em] text-zinc-100 sm:text-2xl">
                {section.heading}
              </h2>

              <div className="mt-3.5 space-y-3.5 text-[15px] leading-[1.72] text-zinc-300">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {section.bullets && (
                <ul className="mt-4 space-y-3 rounded-[4px] border border-white/[0.08] bg-[#101114] p-5 text-[14px] leading-relaxed text-zinc-300">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-1 font-mono text-xs text-signal">
                        ▸
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.codeBlock && (
                <div className="mt-5 overflow-hidden rounded-[4px] border border-white/[0.09] bg-[#080a0e]">
                  <div className="border-b border-white/[0.07] bg-[#101114] px-4 py-2 font-mono text-[10px] tracking-[0.06em] text-zinc-400">
                    {section.codeBlock.label}
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-[1.65] text-zinc-200">
                    <code>{section.codeBlock.code}</code>
                  </pre>
                </div>
              )}

              {section.table && (
                <div className="mt-5 overflow-hidden rounded-[4px] border border-white/[0.09] bg-[#101114]">
                  {section.table.caption && (
                    <div className="border-b border-white/[0.07] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-400">
                      {section.table.caption}
                    </div>
                  )}
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left font-mono text-[11.5px]">
                      <thead>
                        <tr className="border-b border-white/[0.08] bg-[#0a0a0c] text-[10px] uppercase tracking-[0.08em] text-zinc-400">
                          {section.table.headers.map((header) => (
                            <th key={header} className="px-3.5 py-2.5 font-medium">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.06] text-zinc-200">
                        {section.table.rows.map((row) => (
                          <tr key={row.join('|')}>
                            {row.map((cell, cellIdx) => (
                              <td
                                key={`${cell}-${cellIdx}`}
                                className={`tick px-3.5 py-2.5 ${
                                  cellIdx === 0
                                    ? 'font-medium text-zinc-100'
                                    : 'text-zinc-300'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </section>
          ))}

          <section className="swiss-frame rounded-[4px] border border-signal/25 bg-[#101114] p-5 sm:p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal">
              Trade-offs &amp; scope boundaries
            </p>
            <ul className="mt-3 space-y-2.5 text-[14px] leading-relaxed text-zinc-300">
              {note.tradeoffs.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="font-mono text-zinc-500">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <nav
          aria-label="Next engineering note"
          className="mt-14 border-t border-white/[0.08] pt-6"
        >
          <Link
            href={`/notes/${nextNote.slug}`}
            className="group flex flex-wrap items-center justify-between gap-4"
          >
            <span>
              <span className="mono-label">Next engineering note</span>
              <span className="mt-1.5 block font-display text-lg font-medium tracking-[-0.025em] text-zinc-200 group-hover:text-white sm:text-xl">
                {nextNote.title}
              </span>
            </span>
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-500 group-hover:text-signal">
              {nextNote.code}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </nav>
      </article>
    </main>
  );
}
