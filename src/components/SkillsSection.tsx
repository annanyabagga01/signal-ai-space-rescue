import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Atom,
  Braces,
  Cpu,
  GitBranch,
  Layers,
  LayoutGrid,
  Lightbulb,
  Palette,
  Terminal,
  Wind,
} from 'lucide-react';
import {
  PORTFOLIO_DATA,
  type SkillCategory,
  type SkillIconKey,
} from '../data/portfolioData';

const SKILL_ICONS: Record<SkillIconKey, typeof Atom> = {
  react: Atom,
  nextjs: Layers,
  typescript: Braces,
  tailwind: Wind,
  javascript: Terminal,
  python: LayoutGrid,
  ai: Cpu,
  git: GitBranch,
  design: Palette,
  puzzle: Lightbulb,
};

const FILTER_OPTIONS: Array<'All' | SkillCategory> = [
  'All',
  'Frontend',
  'AI & Code',
  'Craft',
];

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');
  const { skillsSection, skills } = PORTFOLIO_DATA;

  const filteredSkills =
    selectedCategory === 'All'
      ? skills
      : skills.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-[#CBBBA8]/80 dark:border-[#4A3B31]/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Filter Controls */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="font-pixel text-xs tracking-[0.18em] text-[#B86F52] dark:text-[#C98264]">
              {skillsSection.sectionTitle}
            </p>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#352820] dark:text-[#F3EBDD] [text-wrap:balance]">
              {skillsSection.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#66584D] dark:text-[#C8BCB0]">
              {skillsSection.subtitle}
            </p>
          </motion.div>

          {/* Segmented Interactive Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#E5D6C3] dark:bg-[#292019] p-1 self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B86F52] dark:focus-visible:outline-[#C98264] ${
                    active
                      ? 'bg-[#B86F52] text-[#FAF6EF] dark:bg-[#C98264] dark:text-[#211A16]'
                      : 'text-[#66584D] hover:text-[#352820] dark:text-[#B8AA9B] dark:hover:text-[#F3EBDD]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 10 Earthy Power-Up Cards (alternating terracotta & olive icons/XP meters) */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredSkills.map((skill, index) => {
            const IconComponent = SKILL_ICONS[skill.icon];
            const totalSegments = 10;
            const filledSegments = Math.round((skill.xp / skill.maxXp) * totalSegments);
            const isTerracottaAccent = index % 2 === 0;

            return (
              <motion.article
                key={skill.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.04, 0.28),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] p-5 sm:p-6 arcade-glow-hover hover:border-[#B86F52] dark:hover:border-[#C98264]"
              >
                <div className="flex items-start gap-4">
                  {/* Small Terracotta & Olive Power-Up Icon */}
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors duration-150 ${
                      isTerracottaAccent
                        ? 'border-[#B86F52]/40 bg-[#E5D6C3]/70 text-[#B86F52] group-hover:bg-[#B86F52] group-hover:text-[#FAF6EF] dark:border-[#C98264]/40 dark:bg-[#292019] dark:text-[#C98264] dark:group-hover:bg-[#C98264] dark:group-hover:text-[#211A16]'
                        : 'border-[#747A52]/40 bg-[#E5D6C3]/70 text-[#747A52] group-hover:bg-[#747A52] group-hover:text-[#FAF6EF] dark:border-[#9BA378]/40 dark:bg-[#292019] dark:text-[#9BA378] dark:group-hover:bg-[#9BA378] dark:group-hover:text-[#211A16]'
                    }`}
                  >
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold text-[#352820] dark:text-[#F3EBDD]">
                        {skill.name}
                      </h3>
                      <span
                        className={`font-pixel text-[10px] tracking-wider whitespace-nowrap shrink-0 tabular-nums ${
                          isTerracottaAccent
                            ? 'text-[#B86F52] dark:text-[#C98264]'
                            : 'text-[#747A52] dark:text-[#9BA378]'
                        }`}
                      >
                        {skill.levelLabel}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#66584D] dark:text-[#C8BCB0]">
                      {skill.description}
                    </p>
                  </div>
                </div>

                {/* Earthy Game-Style Pixel XP Indicator */}
                <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#E5D6C3] dark:border-[#4A3B31]/80 pt-3.5">
                  <div
                    aria-label={`${skill.xp} out of ${skill.maxXp} experience points`}
                    className="flex items-center gap-1"
                  >
                    {Array.from({ length: totalSegments }).map((_, segIdx) => (
                      <span
                        key={segIdx}
                        className={`h-2 w-2.5 sm:w-3 rounded-[2px] transition-colors duration-200 ${
                          segIdx < filledSegments
                            ? isTerracottaAccent
                              ? 'bg-[#B86F52] dark:bg-[#C98264]'
                              : 'bg-[#747A52] dark:bg-[#9BA378]'
                            : 'bg-[#E5D6C3] dark:bg-[#4A3B31]/65'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#817467] dark:text-[#B8AA9B] tabular-nums">
                    <span>{skill.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-pixel text-[10px] text-[#352820] dark:text-[#F3EBDD]">
                      {skill.xp} XP
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
