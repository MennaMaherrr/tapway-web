import { useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  MapPin,
  QrCode,
  Radio,
  Smartphone,
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useInView } from '../hooks/useInView';
import { TRANSLATIONS } from '../data/translations';

const STEP_ICONS = [MapPin, CreditCard, Smartphone, QrCode];

export function BoardingFlowSection() {
  const { lang, isArabic } = useLanguage();
  const t = TRANSLATIONS[lang].flow;
  const [sectionRef, isVisible] = useInView();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeStep = t.steps[activeIndex];
  const ActiveIcon = STEP_ICONS[activeIndex];

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="bg-white py-20 sm:py-26"
    >
      <div
        className={`section-reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'section-reveal-visible' : 'section-reveal-hidden'
        }`}
      >
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#162A3B] sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#526677]">
            {t.lead}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Ordered 4-step end-to-end journey */}
          <div className="space-y-3 lg:col-span-7">
            {t.steps.map((step, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-start transition-all active:scale-[0.99] cursor-pointer ${
                    isSelected
                      ? 'border-[#007E78] bg-[#E8F6F4]/65 shadow-[0_12px_28px_-16px_rgba(0,126,120,0.45)]'
                      : 'border-[#DCE5EC] bg-white hover:border-[#007E78]/45 hover:bg-[#F5F8FA]/60'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold tabular-nums transition-colors ${
                      isSelected
                        ? 'bg-[#007E78] text-white shadow-[0_0_18px_rgba(87,220,197,0.4)]'
                        : 'bg-[#F5F8FA] text-[#162A3B]'
                    }`}
                  >
                    {step.num}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#162A3B]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#526677]">
                      {step.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Synchronized interactive stage */}
          <div className="lg:col-span-5">
            <div className="tapway-hero-stage relative overflow-hidden rounded-3xl border border-[#57DCC5]/25 p-7 text-white shadow-[0_24px_54px_-16px_rgba(8,19,29,0.55)]">
              <div className="flex items-center justify-between">
                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#57DCC5]/18 text-[#57DCC5]">
                  {activeIndex === 2 && (
                    <span
                      className="animate-nfc-wave absolute inset-0 rounded-2xl border border-[#57DCC5]/65"
                      aria-hidden="true"
                    />
                  )}
                  <ActiveIcon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="rounded-full border border-[#57DCC5]/30 bg-white/8 px-3 py-1 text-xs font-bold text-[#57DCC5] tabular-nums">
                  {activeStep.num} / 04
                </span>
              </div>

              <div key={activeIndex} className="animate-step-swap">
                <p className="mt-7 text-sm font-medium text-white/75">
                  {activeStep.previewTitle}
                </p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-white tabular-nums">
                  {activeStep.previewAmount}
                </p>

                {activeIndex === 0 && (
                  <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-xs">
                    <span className="inline-flex items-center gap-2 font-bold text-white">
                      <MapPin className="h-4 w-4 text-[#57DCC5]" aria-hidden="true" />
                      <span>
                        {isArabic ? 'أقرب محطة: 300 م' : 'Nearest stop: 300 m'}
                      </span>
                    </span>
                    <span className="rounded-full bg-[#57DCC5]/20 px-2.5 py-0.5 font-bold text-[#57DCC5]">
                      GPS
                    </span>
                  </div>
                )}

                {activeIndex === 1 && (
                  <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-xs">
                    <span className="inline-flex items-center gap-2 font-bold text-white">
                      <span className="rounded bg-white/15 px-2 py-0.5 text-[10px] text-[#57DCC5]">
                        VISA
                      </span>
                      <span dir="ltr">•••• 4242</span>
                    </span>
                    <span className="rounded-full bg-[#57DCC5]/20 px-2.5 py-0.5 font-bold text-[#57DCC5]">
                      {isArabic ? 'رسوم 0.00' : 'Free 0.00'}
                    </span>
                  </div>
                )}

                {activeIndex === 2 && (
                  <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#57DCC5]/30 bg-[#57DCC5]/10 px-4 py-3 text-xs">
                    <span className="inline-flex items-center gap-2 font-bold text-[#57DCC5]">
                      <Radio className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {isArabic ? 'خصم ذري آمن (RPC)' : 'Atomic RPC Verified'}
                      </span>
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-[#57DCC5]" aria-hidden="true" />
                  </div>
                )}

                {activeIndex === 3 && (
                  <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-xs">
                    <span className="font-medium text-white/85">
                      {isArabic
                        ? 'تذكرة صعود جاهزة بدون إنترنت'
                        : 'Offline-ready boarding pass'}
                    </span>
                    <QrCode className="h-6 w-6 text-[#57DCC5]" aria-hidden="true" />
                  </div>
                )}

                <div className="mt-4 text-xs text-white/70">
                  {activeStep.previewMeta}
                </div>
              </div>

              <div className="mt-6 flex gap-2">
                {t.steps.map((s, idx) => (
                  <button
                    key={s.num}
                    type="button"
                    aria-label={`${isArabic ? 'خطوة' : 'Step'} ${s.num}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 flex-1 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'bg-[#57DCC5] shadow-[0_0_12px_rgba(87,220,197,0.6)]'
                        : idx < activeIndex
                          ? 'bg-[#57DCC5]/50'
                          : 'bg-white/18 hover:bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
