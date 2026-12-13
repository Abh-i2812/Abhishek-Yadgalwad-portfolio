import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Code2, ExternalLink, Layers, Sparkles, X } from 'lucide-react';
import { PROJECTS_LIST, type ProjectItem } from '../data/portfolioData';

const CATEGORIES = [
  'All',
  'Web Development',
  'Programming',
  'UI/UX Design',
  'Creative Projects',
] as const;

interface ProjectsSectionProps {
  externalSelectedProjectId: string | null;
  onClearExternalSelection: () => void;
}

export function ProjectsSection({
  externalSelectedProjectId,
  onClearExternalSelection,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!externalSelectedProjectId) return;
    const match = PROJECTS_LIST.find((p) => p.id === externalSelectedProjectId);
    if (match) {
      setFilter('All');
      setSelectedProject(match);
    }
    onClearExternalSelection();
  }, [externalSelectedProjectId, onClearExternalSelection]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const visibleProjects =
    filter === 'All'
      ? PROJECTS_LIST
      : PROJECTS_LIST.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      aria-label="Projects Showcase"
      className="relative border-t border-[var(--line)] bg-[var(--bg)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[88rem] px-5 md:px-10 lg:px-14">
        {/* Header & Filters */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--muted)]" />
              <span>Selected Works & Builds</span>
            </div>
            <h2 className="text-[clamp(2.2rem,5vw,4rem)] leading-[1.03] font-bold tracking-[-0.04em] text-[var(--fg)]">
              My Projects
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
              Showcase cards built in the alternating studio layout—ready to display your uploaded project screenshots, live demos, and source links.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                  filter === cat
                    ? 'border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]'
                    : 'border-[var(--chip-line)] bg-[var(--chip-bg)] text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Alternating Zigzag Showcase Cards (matching reference Web/App project cards) */}
        <div className="space-y-8">
          {visibleProjects.map((project, idx) => {
            const mediaRight = idx % 2 === 0;
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--panel)] p-6 transition-colors duration-300 hover:border-[var(--fg)]/30 sm:p-8 lg:p-12"
              >
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Text Column */}
                  <div
                    className={`flex flex-col items-start lg:col-span-6 ${
                      mediaRight ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[var(--muted)]">
                        {project.eyebrow}
                      </span>
                    </div>

                    <h3 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-4xl">
                      {project.title}
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-[var(--muted)] sm:text-base">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--fg)]/80">
                      {project.description}
                    </p>

                    {/* Tech Pills */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--chip-line)] bg-[var(--bg)] px-3.5 py-1 text-xs font-medium text-[var(--fg)]/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="group/btn inline-flex cursor-pointer items-center gap-3 rounded-full bg-[var(--btn-bg)] py-1.5 pr-1.5 pl-5 text-xs font-semibold text-[var(--btn-fg)] transition hover:-translate-y-0.5 sm:text-sm"
                      >
                        <span>View Project</span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--btn-badge-bg)] text-[var(--btn-badge-fg)] transition-transform group-hover/btn:translate-x-0.5">
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Interactive Visual Mockup / Screenshot Frame */}
                  <div
                    className={`lg:col-span-6 ${
                      mediaRight ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <ProjectDeviceMockup project={project} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-[var(--scrim)] p-4 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: 12, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-[var(--line)] bg-[var(--bg)] p-6 shadow-2xl sm:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[var(--muted)]">
                    {selectedProject.eyebrow}
                  </span>
                  <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setSelectedProject(null)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--panel)] text-[var(--fg)] transition hover:bg-[var(--surface)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6">
                <ProjectDeviceMockup project={selectedProject} />
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[var(--fg)]/85 sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)]">
                  Highlights
                </p>
                <ul className="mt-3 space-y-2">
                  {selectedProject.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-[var(--fg)]/85"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--chip-line)] bg-[var(--panel)] px-3.5 py-1 text-xs font-medium text-[var(--fg)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
                {selectedProject.isEditablePlaceholder ? (
                  <span className="text-xs text-[var(--muted)]">
                    Add your screenshot &amp; live URL in{' '}
                    <code className="rounded bg-[var(--panel)] px-1.5 py-0.5 text-[var(--fg)]">
                      src/data/portfolioData.ts
                    </code>
                  </span>
                ) : (
                  <span className="text-xs text-[var(--muted)]">
                    Built with React, TypeScript &amp; Motion
                  </span>
                )}
                <div className="flex gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-fg)]"
                    >
                      Live Demo <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="cursor-pointer rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] px-4 py-2 text-xs font-semibold text-[var(--fg)]"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectDeviceMockup({ project }: { project: ProjectItem }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
    });
  };

  if (project.screenshotUrl) {
    return (
      <div className="overflow-hidden rounded-[1.35rem] border border-[var(--line)] bg-[#141212] shadow-xl">
        <img
          src={project.screenshotUrl}
          alt={project.title}
          className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{ perspective: '1000px' }}
      className="relative flex flex-col items-center justify-center rounded-[1.35rem] bg-[var(--surface)]/70 p-6 sm:p-8"
    >
      {/* Studio Monitor / Device Bezel matching reference step_47_shot_1 */}
      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 240, damping: 22 }}
        className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#141212] text-[#E8E4E0] shadow-2xl"
      >
        {/* Top OS Chrome */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
          </div>
          <span className="text-[10px] tracking-[0.14em] uppercase text-[#857878]">
            {project.category}
          </span>
        </div>

        {/* Device Inner Preview */}
        <div
          className="relative flex min-h-[210px] flex-col justify-between p-5 sm:min-h-[240px] sm:p-7"
          style={{
            background: `radial-gradient(circle at 80% 20%, ${project.accentColor}66 0%, #141212 72%)`,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-medium text-[#E8E4E0]">
              {project.mockupType === 'browser' && <Layers className="h-3 w-3" />}
              {project.mockupType === 'system' && <Code2 className="h-3 w-3" />}
              {(project.mockupType === 'mobile' || project.mockupType === 'design') && (
                <Sparkles className="h-3 w-3" />
              )}
              {project.mockupType.toUpperCase()} PREVIEW
            </span>
          </div>

          <div className="my-4">
            <div className="text-2xl font-bold tracking-tight text-[#E8E4E0] sm:text-3xl">
              {project.title}
            </div>
            <p className="mt-1.5 max-w-sm text-xs text-[#B5A8A8]">{project.subtitle}</p>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[10px] text-[#857878]">
            <span>{project.technologies.slice(0, 3).join(' · ')}</span>
            <span className="text-[#E8E4E0]/80">Screenshot Slot</span>
          </div>
        </div>
      </motion.div>

      {/* Subtle Monitor Pedestal Stand */}
      <div className="h-4 w-12 bg-gradient-to-b from-[#9c948d] to-[#69625d] opacity-75" />
      <div className="h-1.5 w-28 rounded-full bg-[#8f8780] opacity-70" />
    </div>
  );
}
