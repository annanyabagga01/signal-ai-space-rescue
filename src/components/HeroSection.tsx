import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, Mail, User } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);
  const { hero } = PORTFOLIO_DATA;

  const nameParts = hero.name.split(' ');
  const firstName = nameParts[0] ?? hero.name;
  const restName = nameParts.slice(1).join(' ');

  const floatingPixels: Array<{
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
    size: number;
    delay: number;
    accent: 'terracotta' | 'olive';
  }> = [
    { top: '-10px', left: '14%', size: 7, delay: 0, accent: 'terracotta' },
    { top: '24%', right: '-10px', size: 8, delay: 0.8, accent: 'olive' },
    { bottom: '18%', left: '-12px', size: 6, delay: 1.4, accent: 'olive' },
    { bottom: '-8px', right: '20%', size: 6, delay: 0.4, accent: 'terracotta' },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Balanced 2-column split on desktop, clean single column on mobile */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left Column: Main Typography & CTAs */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 flex items-center gap-3"
            >
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 rounded-[2px] bg-[#747A52] dark:bg-[#9BA378]"
              />
              <span className="font-pixel text-xs tracking-[0.18em] text-[#B86F52] dark:text-[#C98264]">
                {hero.kicker}
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.03] tracking-tight text-[#352820] dark:text-[#F3EBDD] [text-wrap:balance]"
            >
              <span>{firstName}</span>{' '}
              {restName ? (
                <span className="text-[#B86F52] dark:text-[#C98264]">{restName}</span>
              ) : null}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-base sm:text-lg font-medium text-[#747A52] dark:text-[#9BA378] tracking-wide"
            >
              {hero.subtitle}
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-xl text-base leading-relaxed text-[#66584D] dark:text-[#C8BCB0]"
            >
              {hero.description}
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5"
            >
              <a
                href={hero.primaryCta.href}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#B86F52] dark:bg-[#C98264] px-6 py-3 font-pixel text-xs tracking-wider text-[#FAF6EF] dark:text-[#211A16] whitespace-nowrap shrink-0 shadow-[0_4px_0_#8F5139] dark:shadow-[0_4px_0_#94563D] arcade-btn-glow hover:bg-[#A66045] dark:hover:bg-[#D58E70] active:translate-y-[1px] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B86F52] dark:focus-visible:outline-[#C98264]"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] px-6 py-3 font-pixel text-xs tracking-wider text-[#352820] dark:text-[#F3EBDD] whitespace-nowrap shrink-0 arcade-btn-glow hover:border-[#747A52] hover:text-[#747A52] dark:hover:border-[#9BA378] dark:hover:text-[#9BA378] active:translate-y-[1px] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#747A52] dark:focus-visible:outline-[#9BA378]"
              >
                <Mail
                  className="h-3.5 w-3.5 shrink-0 text-[#747A52] dark:text-[#9BA378]"
                  aria-hidden="true"
                />
                <span>{hero.secondaryCta.label}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Beige Retro Player Profile Card with Olive Details & Terracotta Border */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center lg:col-span-5"
          >
            {/* Subtle Floating Earthy Pixel Accents around Profile Card */}
            {floatingPixels.map((px, idx) => (
              <motion.span
                key={idx}
                aria-hidden="true"
                style={{
                  top: px.top,
                  bottom: px.bottom,
                  left: px.left,
                  right: px.right,
                  width: px.size,
                  height: px.size,
                }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: [0, -6, 0],
                        opacity: [0.4, 0.85, 0.4],
                      }
                }
                transition={{
                  duration: 3.6,
                  delay: px.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className={`pointer-events-none absolute hidden sm:block rounded-[1px] ${
                  px.accent === 'terracotta'
                    ? 'bg-[#B86F52] dark:bg-[#C98264]'
                    : 'bg-[#747A52] dark:bg-[#9BA378]'
                }`}
              />
            ))}

            <div className="relative w-full max-w-md lg:max-w-none rounded-2xl border border-[#B86F52]/55 dark:border-[#C98264]/45 bg-[#E5D6C3] dark:bg-[#30251D] p-4 sm:p-5 vintage-card-3d">
              {/* Olive vintage corner accents */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t-2 border-l-2 border-[#747A52] dark:border-[#9BA378]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t-2 border-r-2 border-[#747A52] dark:border-[#9BA378]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b-2 border-l-2 border-[#747A52] dark:border-[#9BA378]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b-2 border-r-2 border-[#747A52] dark:border-[#9BA378]"
              />

              {/* Card Header Meta */}
              <div className="mb-3.5 flex items-center justify-between px-1 text-xs">
                <span className="font-pixel text-[11px] tracking-wider text-[#352820] dark:text-[#F3EBDD]">
                  PLAYER CARD
                </span>
                <span className="font-pixel text-[11px] text-[#747A52] dark:text-[#9BA378] tabular-nums">
                  {hero.playerCard.playerCode}
                </span>
              </div>

              {/* Portrait Frame with Warm Vintage Film Tone & Scanline Sweep */}
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#211A16]">
                {!imageError ? (
                  <img
                    src={hero.playerCard.photoUrl}
                    alt={hero.playerCard.photoAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-[50%_68%] sepia-[0.16] contrast-[1.04] saturate-[0.9] transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#FAF6EF] dark:bg-[#292019] p-6 text-center">
                    <User
                      className="h-12 w-12 text-[#817467] dark:text-[#B8AA9B]"
                      aria-hidden="true"
                    />
                    <span className="font-pixel text-xs text-[#817467] dark:text-[#B8AA9B]">
                      {hero.playerCard.playerName}
                    </span>
                  </div>
                )}

                {/* Warm CRT scanlines + soft ivory sweep */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 crt-scanlines opacity-55"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#FAF6EF]/25 to-transparent animate-scan-sweep"
                />
              </div>

              {/* Structured Player Readout Rows */}
              <dl className="mt-4 divide-y divide-[#CBBBA8]/80 dark:divide-[#4A3B31]/90 px-1 text-sm">
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="font-pixel text-[10px] tracking-wider text-[#747A52] dark:text-[#9BA378]">
                    PLAYER
                  </dt>
                  <dd className="font-semibold text-[#352820] dark:text-[#F3EBDD]">
                    {hero.playerCard.playerName}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="font-pixel text-[10px] tracking-wider text-[#747A52] dark:text-[#9BA378]">
                    LEVEL
                  </dt>
                  <dd className="font-medium text-[#352820] dark:text-[#E5D6C3]">
                    {hero.playerCard.level}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 pt-2.5">
                  <dt className="font-pixel text-[10px] tracking-wider text-[#747A52] dark:text-[#9BA378]">
                    STATUS
                  </dt>
                  <dd className="font-medium text-[#B86F52] dark:text-[#C98264] text-right">
                    {hero.playerCard.status}
                  </dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Earthy Arcade Summary Strip Below Hero Split */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 border-y border-[#CBBBA8] dark:border-[#4A3B31] divide-y lg:divide-y-0 lg:divide-x divide-[#CBBBA8] dark:divide-[#4A3B31]"
        >
          {hero.highlightsStrip.map((item, idx) => (
            <div
              key={item.label}
              className={`py-4 sm:py-5 ${
                idx % 2 === 1
                  ? 'pl-4 sm:pl-6 border-l lg:border-l-0 border-[#CBBBA8] dark:border-[#4A3B31]'
                  : 'pr-4 sm:pr-6'
              } ${idx > 0 ? 'lg:px-6' : 'lg:pr-6'}`}
            >
              <p className="font-pixel text-[10px] tracking-wider text-[#747A52] dark:text-[#9BA378]">
                {item.label}
              </p>
              <p className="mt-1.5 font-display text-base sm:text-lg font-semibold text-[#352820] dark:text-[#F3EBDD] tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
