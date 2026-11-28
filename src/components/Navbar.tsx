import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const sections = PORTFOLIO_DATA.navigation.map((item) =>
        item.href.replace('#', '')
      );
      const scrollPosition = window.scrollY + 140;

      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = `#${id}`;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const [brandBase, brandExt] = PORTFOLIO_DATA.brand.logo.split('.');

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F3EBDD]/92 dark:bg-[#211A16]/92 backdrop-blur-md border-b border-[#CBBBA8] dark:border-[#4A3B31]'
          : 'bg-[#F3EBDD]/82 dark:bg-[#211A16]/82 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-pixel text-sm sm:text-base tracking-wider text-[#352820] dark:text-[#F3EBDD] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B86F52] dark:focus-visible:outline-[#C98264]"
        >
          {brandBase}
          {brandExt ? (
            <span className="text-[#B86F52] dark:text-[#C98264]">.{brandExt}</span>
          ) : null}
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {PORTFOLIO_DATA.navigation.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`group relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B86F52] dark:focus-visible:outline-[#C98264] ${
                  isActive
                    ? 'text-[#352820] dark:text-[#F3EBDD]'
                    : 'text-[#817467] hover:text-[#352820] dark:text-[#B8AA9B] dark:hover:text-[#F3EBDD]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#B86F52] dark:bg-[#C98264] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle action (and compact menu button on mobile) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] px-3.5 text-xs font-medium text-[#352820] dark:text-[#F3EBDD] whitespace-nowrap shrink-0 arcade-btn-glow hover:border-[#B86F52] dark:hover:border-[#C98264] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B86F52] dark:focus-visible:outline-[#C98264]"
          >
            {theme === 'dark' ? (
              <>
                <Sun
                  className="h-3.5 w-3.5 shrink-0 text-[#C98264]"
                  aria-hidden="true"
                />
                <span className="font-pixel text-[11px] tracking-wide">LIGHT</span>
              </>
            ) : (
              <>
                <Moon
                  className="h-3.5 w-3.5 shrink-0 text-[#747A52]"
                  aria-hidden="true"
                />
                <span className="font-pixel text-[11px] tracking-wide">DARK</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52] dark:hover:border-[#C98264] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B86F52] dark:focus-visible:outline-[#C98264]"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-b border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#292019] px-4 py-3"
          >
            <div className="flex flex-col divide-y divide-[#E5D6C3] dark:divide-[#4A3B31]/70">
              {PORTFOLIO_DATA.navigation.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="flex min-h-[44px] items-center justify-between py-2.5 text-sm font-medium text-[#352820] dark:text-[#F3EBDD] hover:text-[#B86F52] dark:hover:text-[#C98264] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-pixel text-[10px] text-[#747A52] dark:text-[#9BA378] tabular-nums">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
