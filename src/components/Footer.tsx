import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [brandBase, brandExt] = PORTFOLIO_DATA.brand.logo.split('.');

  return (
    <footer className="border-t border-[#CBBBA8] dark:border-[#4A3B31] bg-[#E5D6C3]/45 dark:bg-[#1B1512]/70 py-8 sm:py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#817467] dark:text-[#B8AA9B]">
          <span className="font-pixel text-[11px] text-[#352820] dark:text-[#F3EBDD]">
            {brandBase}
            {brandExt ? (
              <span className="text-[#B86F52] dark:text-[#C98264]">.{brandExt}</span>
            ) : null}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            © {PORTFOLIO_DATA.brand.year} {PORTFOLIO_DATA.brand.copyrightName}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <nav
            aria-label="Footer navigation"
            className="flex items-center gap-5 text-xs text-[#817467] dark:text-[#B8AA9B]"
          >
            {PORTFOLIO_DATA.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#B86F52] dark:hover:text-[#C98264] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] px-3 py-1.5 font-pixel text-[10px] tracking-wider text-[#352820] dark:text-[#F3EBDD] whitespace-nowrap shrink-0 hover:border-[#B86F52] hover:text-[#B86F52] dark:hover:border-[#C98264] dark:hover:text-[#C98264] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B86F52] dark:focus-visible:outline-[#C98264]"
          >
            <ArrowUp className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>TOP</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
