import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, ExternalLink, Github, Maximize2, X } from 'lucide-react';
import {
  PORTFOLIO_DATA,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectEmblem } from './ProjectEmblem';

const PROJECT_FILTERS: Array<'All Levels' | ProjectCategory> = [
  'All Levels',
  'AI',
  'Web Apps',
  'Creative',
];

interface LevelCardProps {
  project: ProjectItem;
  index: number;
  onInspect: (project: ProjectItem) => void;
}

function LevelCard({ project, index, onInspect }: LevelCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springX = useSpring(pointerX, { stiffness: 260, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [4.5, -4.5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4.5, 4.5]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (event.clientX - rect.left) / rect.width - 0.5;
    const yPct = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(xPct);
    pointerY.set(yPct);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  // Alternate collectible warm cream/ivory and soft beige card backgrounds
  const isBeigeVariant = index % 2 === 1;

  return (
    <motion.div
      ref={cardRef}
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.4,
        delay: Math.min((index % 4) * 0.06, 0.24),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
              transformStyle: 'preserve-3d',
            }
      }
      className={`group relative flex flex-col justify-between rounded-2xl border border-[#CBBBA8] dark:border-[#4A3B31] arcade-glow-hover hover:border-[#B86F52] dark:hover:border-[#C98264] ${
        isBeigeVariant
          ? 'bg-[#E5D6C3]/85 dark:bg-[#292019]'
          : 'bg-[#FAF6EF] dark:bg-[#30251D]'
      }`}
    >
      {/* Top Visual Stage Banner (clickable to inspect level) */}
      <div>
        <button
          type="button"
          onClick={() => onInspect(project)}
          aria-label={`Inspect ${project.title} details`}
          className="block w-full rounded-t-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B86F52] dark:focus-visible:outline-[#C98264]"
        >
          <ProjectEmblem
            emblem={project.emblem}
            variant={isBeigeVariant ? 'beige' : 'cream'}
          />
        </button>

        {/* Card Body */}
        <div className="p-5 sm:p-6">
          {/* Terracotta Level Number & Earthy XP Metadata */}
          <div className="flex items-center justify-between gap-3 text-xs text-[#817467] dark:text-[#B8AA9B] tabular-nums">
            <div className="flex items-center gap-2">
              <span className="font-pixel text-[11px] tracking-wider text-[#B86F52] dark:text-[#C98264]">
                {project.levelNumber}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
            </div>
            <span className="font-pixel text-[10px] tracking-wider text-[#747A52] dark:text-[#9BA378] whitespace-nowrap shrink-0">
              +{project.xpPoints.toLocaleString()} XP
            </span>
          </div>

          <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#352820] dark:text-[#F3EBDD]">
            {project.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#66584D] dark:text-[#C8BCB0]">
            {project.shortDescription}
          </p>

          {/* Olive Green Technology Stack Line */}
          <p className="mt-4 text-xs font-medium text-[#747A52] dark:text-[#9BA378] leading-relaxed">
            {project.technologies.join(' · ')}
          </p>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="flex flex-wrap items-center gap-2.5 border-t border-[#CBBBA8]/80 dark:border-[#4A3B31]/90 px-5 py-4 sm:px-6">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF]/80 dark:bg-[#211A16]/70 px-3.5 py-2 text-xs font-medium text-[#352820] dark:text-[#F3EBDD] whitespace-nowrap shrink-0 hover:border-[#747A52] hover:bg-[#747A52] hover:text-[#FAF6EF] dark:hover:border-[#9BA378] dark:hover:bg-[#9BA378] dark:hover:text-[#211A16] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#747A52] dark:focus-visible:outline-[#9BA378]"
        >
          <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>GitHub</span>
        </a>

        {project.liveDemoUrl && (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#B86F52] dark:bg-[#C98264] px-3.5 py-2 text-xs font-medium text-[#FAF6EF] dark:text-[#211A16] whitespace-nowrap shrink-0 arcade-btn-glow hover:bg-[#A66045] dark:hover:bg-[#D58E70] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B86F52] dark:focus-visible:outline-[#C98264]"
          >
            <span>Live Demo</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        )}

        <button
          type="button"
          onClick={() => onInspect(project)}
          className="ml-auto inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[#817467] hover:text-[#352820] dark:text-[#B8AA9B] dark:hover:text-[#F3EBDD] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B86F52] dark:focus-visible:outline-[#C98264]"
        >
          <Maximize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Details</span>
        </button>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<'All Levels' | ProjectCategory>(
    'All Levels'
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { projectsSection, projects } = PORTFOLIO_DATA;

  const filteredProjects =
    activeFilter === 'All Levels'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-[#CBBBA8]/80 dark:border-[#4A3B31]/80 bg-[#E5D6C3]/35 dark:bg-[#292019]/55 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Interactive World Map Filter */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="font-pixel text-xs tracking-[0.18em] text-[#B86F52] dark:text-[#C98264]">
              {projectsSection.sectionTitle}
            </p>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#352820] dark:text-[#F3EBDD] [text-wrap:balance]">
              {projectsSection.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#66584D] dark:text-[#C8BCB0]">
              {projectsSection.subtitle}
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] p-1 self-start md:self-auto"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B86F52] dark:focus-visible:outline-[#C98264] ${
                    isActive
                      ? 'bg-[#B86F52] text-[#FAF6EF] dark:bg-[#C98264] dark:text-[#211A16]'
                      : 'text-[#66584D] hover:text-[#352820] dark:text-[#B8AA9B] dark:hover:text-[#F3EBDD]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* 10 Collectible Game Level Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <LevelCard
              key={project.id}
              project={project}
              index={index}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Level Briefing Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="level-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#211A16]/75 p-4 sm:p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between border-b border-[#E5D6C3] dark:border-[#4A3B31] px-5 py-4 sm:px-6">
                <div className="flex items-center gap-2 text-xs text-[#817467] dark:text-[#B8AA9B] tabular-nums">
                  <span className="font-pixel text-[11px] text-[#B86F52] dark:text-[#C98264]">
                    {selectedProject.levelNumber}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-pixel text-[10px] text-[#747A52] dark:text-[#9BA378]">
                    +{selectedProject.xpPoints.toLocaleString()} XP
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close level details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52] hover:bg-[#B86F52] hover:text-[#FAF6EF] dark:hover:border-[#C98264] dark:hover:bg-[#C98264] dark:hover:text-[#211A16] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B86F52] dark:focus-visible:outline-[#C98264]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <ProjectEmblem emblem={selectedProject.emblem} variant="cream" />

              <div className="p-5 sm:p-6">
                <h3
                  id="level-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#352820] dark:text-[#F3EBDD]"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4F3F34] dark:text-[#DDD1C4]">
                  {selectedProject.detailedOverview}
                </p>

                <div className="mt-6 border-t border-[#E5D6C3] dark:border-[#4A3B31] pt-5">
                  <p className="font-pixel text-[10px] tracking-wider text-[#B86F52] dark:text-[#C98264]">
                    STAGE HIGHLIGHTS
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[#66584D] dark:text-[#C8BCB0]">
                    {selectedProject.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#747A52] dark:bg-[#9BA378]"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#E5D6C3] dark:border-[#4A3B31] pt-5">
                  <p className="font-pixel text-[10px] tracking-wider text-[#817467] dark:text-[#B8AA9B]">
                    TECH LOADOUT
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#747A52] dark:text-[#9BA378]">
                    {selectedProject.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#211A16] px-5 py-2.5 text-sm font-medium text-[#352820] dark:text-[#F3EBDD] hover:border-[#747A52] hover:bg-[#747A52] hover:text-[#FAF6EF] dark:hover:border-[#9BA378] dark:hover:bg-[#9BA378] dark:hover:text-[#211A16] transition-colors"
                  >
                    <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>View on GitHub</span>
                  </a>

                  {selectedProject.liveDemoUrl && (
                    <a
                      href={selectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#B86F52] dark:bg-[#C98264] px-5 py-2.5 text-sm font-medium text-[#FAF6EF] dark:text-[#211A16] arcade-btn-glow hover:bg-[#A66045] dark:hover:bg-[#D58E70] transition-colors"
                    >
                      <span>Open Live Demo</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
