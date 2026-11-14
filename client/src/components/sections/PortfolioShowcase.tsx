import { FolderOpen, Globe, Megaphone, Palette, ArrowUpRight } from 'lucide-react';
import { projectTypeLabels } from '@/data/content';
import { useFetch } from '@/hooks/useFetch';
import type { Project } from '@/lib/types';
import { Button } from '../Button';
import { Reveal } from '../Reveal';
import { SectionHeading } from '../SectionHeading';
import { CoverPlaceholder } from '../BlogCard';

const slots = [
  { label: 'Websites', Icon: Globe },
  { label: 'Ad campaigns', Icon: Megaphone },
  { label: 'Social creatives', Icon: Palette },
  { label: 'Client case studies', Icon: FolderOpen },
];

function ProjectCard({ project }: { project: Project }) {
  const body = (
    <>
      {project.coverImage?.url ? (
        <img src={project.coverImage.url} alt={project.coverImage.alt ?? project.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      ) : (
        <CoverPlaceholder className="aspect-[4/3] w-full" />
      )}
      <div className="p-6">
        <p className="eyebrow text-brand">{projectTypeLabels[project.type] ?? project.type}</p>
        <h3 className="mt-2.5 flex items-start justify-between gap-3 text-xl font-bold">
          {project.title}
          {project.liveUrl && <ArrowUpRight className="mt-1 size-5 shrink-0" aria-hidden="true" />}
        </h3>
        <p className="mt-2 leading-relaxed text-slate">{project.summary}</p>
      </div>
    </>
  );
  const cls = 'group block overflow-hidden rounded-3xl border border-line bg-white transition-all hover:-translate-y-1 hover:shadow-xl';
  return project.liveUrl ? (
    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/** Pulls published projects from the API. With none yet, shows a designed placeholder, never fabricated work. */
export function PortfolioShowcase() {
  const { data, loading } = useFetch<{ data: Project[] }>('/projects');
  const projects = data?.data ?? [];

  return (
    <section className="bg-paper-2 py-24 lg:py-32">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Selected work" title="Projects we are proud to show" />
          <Button to="/contact" variant="secondary" arrow>
            Start a project
          </Button>
        </Reveal>

        <div className="mt-14">
          {loading ? (
            <div className="grid gap-5 md:grid-cols-3" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <div key={i} className="aspect-[4/3] animate-pulse rounded-3xl bg-paper" />
              ))}
            </div>
          ) : projects.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.slice(0, 6).map((p) => (
                <Reveal key={p._id}>
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="relative">
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Project categories coming soon">
                  {slots.map(({ label, Icon }, i) => (
                    <li
                      key={label}
                      className="flex aspect-[4/5] flex-col justify-between rounded-3xl border border-dashed border-ink/25 p-6 opacity-90"
                      style={{ marginTop: i % 2 ? '1.5rem' : 0 }}
                    >
                      <Icon className="size-7 text-brand" aria-hidden="true" />
                      <div>
                        <p className="font-display text-lg font-bold">{label}</p>
                        <p className="mt-1 text-sm text-slate">Coming soon</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mx-auto mt-14 max-w-xl text-center text-lg leading-relaxed text-slate">
                  We are building our portfolio. Our first projects will be showcased here as they are completed and approved for sharing.
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
