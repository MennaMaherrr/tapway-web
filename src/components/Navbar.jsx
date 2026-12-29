import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { TapWayLogo } from './TapWayLogo';
import { useLanguage } from '../hooks/useLanguage';
import { TRANSLATIONS } from '../data/translations';

export function Navbar() {
  const { lang, isArabic, toggleLang } = useLanguage();
  const t = TRANSLATIONS[lang].nav;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  const navLinks = [
    { href: '#corridors', label: t.routes },
    { href: '#fares', label: t.fares },
    { href: '#how-it-works', label: t.howItWorks },
    { href: '#accessibility', label: t.accessibility },
    { href: '#architecture', label: t.architecture },
  ];

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const isDark = !scrolledPastHero;

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300 ${
        isDark
          ? 'border-white/10 bg-[#08131D]/85 text-white'
          : 'border-[#DCE5EC] bg-[#F5F8FA]/92 text-[#162A3B]'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label="TapWay Home"
          className="rounded-xl py-1 focus-visible:outline-2"
        >
          <TapWayLogo size={34} light={isDark} />
        </a>

        <nav
          aria-label={isArabic ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden items-center gap-7 md:flex"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-[15px] font-medium transition-colors ${
                isDark
                  ? 'text-white/75 hover:text-[#57DCC5]'
                  : 'text-[#3A4F61] hover:text-[#007E78]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={isArabic ? 'Switch to English' : 'التبديل إلى العربية'}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-semibold transition cursor-pointer ${
              isDark
                ? 'border-white/15 bg-white/8 text-white hover:border-[#57DCC5]/60 hover:text-[#57DCC5]'
                : 'border-[#DCE5EC] bg-white text-[#162A3B] hover:border-[#007E78] hover:text-[#007E78]'
            }`}
          >
            <Globe
              className={`h-4 w-4 ${isDark ? 'text-[#57DCC5]' : 'text-[#007E78]'}`}
              aria-hidden="true"
            />
            <span>{isArabic ? 'EN' : 'عربي'}</span>
          </button>

          <a
            href="#simulator"
            className={`hidden rounded-xl px-4 py-2 text-sm font-bold transition sm:inline-flex ${
              isDark
                ? 'bg-[#57DCC5] text-[#08131D] hover:bg-[#70E5D1]'
                : 'bg-[#162A3B] text-white hover:bg-[#0A575B]'
            }`}
          >
            {t.tryDemo}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileOpen
                ? isArabic
                  ? 'إغلاق القائمة'
                  : 'Close menu'
                : isArabic
                  ? 'فتح القائمة'
                  : 'Open menu'
            }
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border md:hidden cursor-pointer ${
              isDark
                ? 'border-white/15 bg-white/8 text-white'
                : 'border-[#DCE5EC] bg-white text-[#162A3B]'
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label={isArabic ? 'قائمة الجوال' : 'Mobile navigation'}
          className={`border-t px-4 py-4 md:hidden ${
            isDark
              ? 'border-white/10 bg-[#0D1E2C] text-white'
              : 'border-[#DCE5EC] bg-white text-[#162A3B]'
          }`}
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-3 py-2.5 text-base font-medium transition ${
                  isDark
                    ? 'text-white/90 hover:bg-white/8 hover:text-[#57DCC5]'
                    : 'text-[#162A3B] hover:bg-[#F5F8FA] hover:text-[#007E78]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#simulator"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-xl bg-[#57DCC5] px-4 py-3 text-center text-sm font-bold text-[#08131D]"
            >
              {t.tryDemo}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
