import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useInView } from '../hooks/useInView';
import { TRANSLATIONS } from '../data/translations';

export function ClosingCtaSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].closing;
  const [sectionRef, isVisible] = useInView();

  return (
    <section ref={sectionRef} className="bg-white py-16 sm:py-20">
      <div
        className={`section-reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'section-reveal-visible' : 'section-reveal-hidden'
        }`}
      >
        <div className="tapway-brand-gradient flex flex-col items-start justify-between gap-8 rounded-3xl border border-[#57DCC5]/20 p-8 text-white shadow-[0_24px_54px_-22px_rgba(8,19,29,0.5)] sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#57DCC5]/15 px-3 py-1 text-xs font-bold text-[#57DCC5]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>TapWay</span>
            </span>
            <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
              {t.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-white/75 sm:text-base">
              {t.lead}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#simulator"
              className="tapway-luminous-cta inline-flex items-center justify-center rounded-2xl px-6 py-3.5 text-sm font-bold text-white"
            >
              {t.primaryCta}
            </a>
            <a
              href="https://github.com/MennaMaherrr/tapway-web"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-2xl border border-white/20 bg-white/[0.06] px-5 py-3.5 text-sm font-bold text-white transition hover:border-[#57DCC5]/60 hover:bg-white/[0.12]"
            >
              <span>{t.githubCta}</span>
              <ArrowUpRight className="h-4 w-4 text-[#57DCC5]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
