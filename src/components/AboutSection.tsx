import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Monitor } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);
  const { about } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-[#CBBBA8]/80 dark:border-[#4A3B31]/80 bg-[#E5D6C3]/35 dark:bg-[#292019]/55 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-pixel text-xs tracking-[0.18em] text-[#B86F52] dark:text-[#C98264]">
            {about.sectionTitle}
          </p>
          <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#352820] dark:text-[#F3EBDD] [text-wrap:balance]">
            {about.heading}
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Editable Workspace Visual */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[260px] rounded-2xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] p-3 arcade-glow-hover">
              <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#CBBBA8]/70 dark:border-[#4A3B31] bg-[#E5D6C3] dark:bg-[#211A16] aspect-[4/3] lg:aspect-auto">
                {!imageError ? (
                  <img
                    src={about.profileImageUrl}
                    alt={about.profileImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover sepia-[0.28] contrast-[1.04] brightness-[0.98] transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full min-h-[240px] w-full flex-col items-center justify-center gap-3 p-6 text-center">
                    <Monitor
                      className="h-10 w-10 text-[#817467] dark:text-[#B8AA9B]"
                      aria-hidden="true"
                    />
                    <span className="font-pixel text-xs text-[#817467] dark:text-[#B8AA9B]">
                      PLAYER WORKSPACE
                    </span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 crt-scanlines opacity-40"
                />
              </div>
            </div>
          </motion.div>

          {/* Bio Prose + Clean Status Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-8 lg:col-span-7"
          >
            <p className="text-base sm:text-lg leading-relaxed text-[#4F3F34] dark:text-[#DDD1C4]">
              {about.bio}
            </p>

            {/* Hairline-divided Player Status Panel */}
            <div className="rounded-2xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] p-5 sm:p-6 arcade-glow-hover">
              <div className="mb-4 flex items-center justify-between border-b border-[#E5D6C3] dark:border-[#4A3B31] pb-3">
                <span className="font-pixel text-xs tracking-wider text-[#B86F52] dark:text-[#C98264]">
                  {about.statusPanelTitle}
                </span>
                <span className="font-pixel text-[10px] text-[#747A52] dark:text-[#9BA378] tabular-nums">
                  STATS 05/05
                </span>
              </div>

              <dl className="divide-y divide-[#E5D6C3] dark:divide-[#4A3B31]/80 text-sm">
                {about.statusRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-3 first:pt-1 last:pb-0"
                  >
                    <dt className="font-pixel text-[10px] tracking-wider text-[#817467] dark:text-[#B8AA9B]">
                      {row.label}
                    </dt>
                    <dd className="font-medium text-[#352820] dark:text-[#F3EBDD] sm:text-right">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
