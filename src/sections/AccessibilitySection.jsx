import { useState } from 'react';
import { Bus, Contrast, Eye, Type } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useInView } from '../hooks/useInView';
import { TRANSLATIONS } from '../data/translations';

const SIZE_CLASSES = [
  { heading: 'text-base', body: 'text-sm', meta: 'text-xs', pct: '100%' },
  { heading: 'text-lg', body: 'text-base', meta: 'text-sm', pct: '115%' },
  { heading: 'text-xl', body: 'text-lg', meta: 'text-base', pct: '130%' },
];

export function AccessibilitySection() {
  const { lang, isArabic } = useLanguage();
  const t = TRANSLATIONS[lang].a11y;
  const [sectionRef, isVisible] = useInView();

  const [sizeIdx, setSizeIdx] = useState(0);
  const [highContrast, setHighContrast] = useState(false);

  const scale = SIZE_CLASSES[sizeIdx];

  return (
    <section
      id="accessibility"
      ref={sectionRef}
      className="border-t border-[#DCE5EC] bg-[#F5F8FA] py-18 sm:py-24"
    >
      <div
        className={`section-reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'section-reveal-visible' : 'section-reveal-hidden'
        }`}
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-bold tracking-tight text-[#162A3B] sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#526677]">
              {t.lead}
            </p>

            {/* Live controls */}
            <div className="mt-8 space-y-5">
              <div className="rounded-2xl border border-[#DCE5EC] bg-white p-4 shadow-xs">
                <div className="mb-3 flex items-center justify-between text-sm font-bold text-[#162A3B]">
                  <span className="inline-flex items-center gap-2">
                    <Type className="h-4 w-4 text-[#007E78]" aria-hidden="true" />
                    <span>{t.textSizeLabel}</span>
                  </span>
                  <span className="rounded-lg bg-[#E8F6F4] px-2.5 py-0.5 text-xs font-bold text-[#007E78] tabular-nums">
                    {scale.pct}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {t.sizes.map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setSizeIdx(idx)}
                      aria-pressed={sizeIdx === idx}
                      className={`rounded-xl py-2.5 text-sm font-bold transition-all active:scale-[0.98] cursor-pointer ${
                        sizeIdx === idx
                          ? 'bg-[#007E78] text-white shadow-[0_8px_18px_-8px_rgba(0,126,120,0.65)]'
                          : 'bg-[#F5F8FA] text-[#162A3B] hover:bg-[#E8F6F4]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#DCE5EC] bg-white p-4 shadow-xs">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8F6F4] text-[#007E78]">
                    <Contrast className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#162A3B]">
                      {t.contrastLabel}
                    </p>
                    <p className="mt-0.5 text-xs text-[#526677]">
                      {t.contrastDesc}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={highContrast}
                  aria-label={t.contrastLabel}
                  onClick={() => setHighContrast((prev) => !prev)}
                  className={`relative h-7 w-13 shrink-0 rounded-full transition-colors cursor-pointer ${
                    highContrast ? 'bg-black' : 'bg-[#CBD7E1]'
                  }`}
                >
                  <span
                    className={`block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                      highContrast
                        ? 'ltr:translate-x-7 rtl:-translate-x-7'
                        : 'ltr:translate-x-1 rtl:-translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Live responding preview card + WCAG readout */}
          <div className="space-y-3 lg:col-span-6">
            <div className="flex items-center justify-between px-1 text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 text-[#526677]">
                <Eye className="h-3.5 w-3.5 text-[#007E78]" aria-hidden="true" />
                <span>{isArabic ? 'معاينة حية للتذكرة' : 'Live ticket preview'}</span>
              </span>
              <span
                dir="ltr"
                className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold transition-colors ${
                  highContrast
                    ? 'bg-black text-white'
                    : 'bg-[#E8F6F4] text-[#007E78]'
                }`}
              >
                {highContrast ? 'WCAG AAA • 21:1' : 'WCAG AA+ • 11.4:1'}
              </span>
            </div>

            <div
              className={`rounded-3xl p-6 transition-all duration-250 sm:p-7 ${
                highContrast
                  ? 'border-[3px] border-black bg-white text-black shadow-none'
                  : 'border border-[#DCE5EC] bg-white text-[#162A3B] shadow-[0_18px_40px_-20px_rgba(22,42,59,0.22)]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-2 rounded-xl px-3 py-1.5 font-bold transition-colors ${
                    scale.meta
                  } ${
                    highContrast
                      ? 'bg-black text-white'
                      : 'bg-[#E8F6F4] text-[#007E78]'
                  }`}
                >
                  <Bus className="h-4 w-4" aria-hidden="true" />
                  <span>{t.sampleActive}</span>
                </span>
                <span
                  dir="ltr"
                  className={`font-mono font-bold tabular-nums ${scale.meta} ${
                    highContrast ? 'text-black' : 'text-[#526677]'
                  }`}
                >
                  TW-150423
                </span>
              </div>

              <h3 className={`mt-5 font-bold leading-snug ${scale.heading}`}>
                {t.sampleRoute}
              </h3>

              <p
                className={`mt-2 leading-relaxed ${scale.body} ${
                  highContrast ? 'font-semibold text-black' : 'text-[#526677]'
                }`}
              >
                {t.sampleMeta}
              </p>

              <div
                className={`mt-5 rounded-2xl p-4 transition-colors ${
                  highContrast
                    ? 'border-2 border-black bg-neutral-100 text-black'
                    : 'bg-[#F5F8FA] text-[#162A3B]'
                }`}
              >
                <p className={`font-bold tabular-nums ${scale.body}`}>
                  {t.sampleBalance}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
