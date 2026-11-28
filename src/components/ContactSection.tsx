import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PORTFOLIO_DATA, type ContactLinkItem } from '../data/portfolioData';

const CONTACT_ICONS: Record<ContactLinkItem['id'], typeof Mail> = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  telegram: Send,
};

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const { contact } = PORTFOLIO_DATA;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.emailAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable in restricted contexts
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[#CBBBA8]/80 dark:border-[#4A3B31]/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] p-6 sm:p-10 lg:p-12 shadow-[0_12px_36px_rgba(53,40,32,0.06)] dark:shadow-[0_16px_40px_rgba(12,8,6,0.35)]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Copy Column */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <p className="font-pixel text-xs tracking-[0.18em] text-[#B86F52] dark:text-[#C98264]">
                {contact.sectionTitle}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#352820] dark:text-[#F3EBDD] [text-wrap:balance]">
                {contact.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#66584D] dark:text-[#C8BCB0]">
                {contact.description}
              </p>

              {/* Primary Say Hello & Quick Copy Email Utility */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${contact.emailAddress}`}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#B86F52] dark:bg-[#C98264] px-5 py-2.5 font-pixel text-xs tracking-wider text-[#FAF6EF] dark:text-[#211A16] whitespace-nowrap shrink-0 shadow-[0_4px_0_#8F5139] dark:shadow-[0_4px_0_#94563D] arcade-btn-glow hover:bg-[#A66045] dark:hover:bg-[#D58E70] active:translate-y-[1px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B86F52] dark:focus-visible:outline-[#C98264]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>SAY HELLO</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-4 py-2.5 text-xs font-medium text-[#352820] dark:text-[#F3EBDD] whitespace-nowrap shrink-0 arcade-btn-glow hover:border-[#747A52] hover:text-[#747A52] dark:hover:border-[#9BA378] dark:hover:text-[#9BA378] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#747A52] dark:focus-visible:outline-[#9BA378]"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#747A52] dark:text-[#9BA378]"
                        aria-hidden="true"
                      />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-3.5 w-3.5 shrink-0 text-[#747A52] dark:text-[#9BA378]"
                        aria-hidden="true"
                      />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Right Column: Warm Earthy Contact Cards Grid */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {contact.links.map((item, idx) => {
                const Icon = CONTACT_ICONS[item.id];
                const isTerracotta = idx % 2 === 0;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    className="group flex min-h-[96px] flex-col justify-between rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD]/75 dark:bg-[#292019] p-4 sm:p-5 arcade-glow-hover hover:border-[#B86F52] dark:hover:border-[#C98264] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B86F52] dark:focus-visible:outline-[#C98264]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isTerracotta
                              ? 'text-[#B86F52] dark:text-[#C98264]'
                              : 'text-[#747A52] dark:text-[#9BA378]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-pixel text-[11px] tracking-wider text-[#352820] dark:text-[#F3EBDD]">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#817467] dark:text-[#B8AA9B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B86F52] dark:group-hover:text-[#C98264] shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-4 truncate text-sm font-medium text-[#66584D] dark:text-[#C8BCB0] group-hover:text-[#352820] dark:group-hover:text-[#F3EBDD] transition-colors">
                      {item.handle}
                    </p>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
