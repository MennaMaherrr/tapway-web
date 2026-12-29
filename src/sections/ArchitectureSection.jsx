import { useState } from 'react';
import { Database, Layers, Map, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useInView } from '../hooks/useInView';
import { TRANSLATIONS } from '../data/translations';

const LAYER_ICONS = [Layers, ShieldCheck, Database, Map];
const PIPELINE_TAGS = [
  { ar: '1. تطبيق Flutter', en: '1. Flutter Client' },
  { ar: '2. Auth & RLS', en: '2. Auth & RLS' },
  { ar: '3. Postgres RPC', en: '3. Postgres RPC' },
  { ar: '4. GPS & Cache', en: '4. GPS & Cache' },
];

export function ArchitectureSection() {
  const { lang, isArabic } = useLanguage();
  const t = TRANSLATIONS[lang].arch;
  const [sectionRef, isVisible] = useInView();
  const [activeLayer, setActiveLayer] = useState(0);

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="tapway-hero-stage relative overflow-hidden py-20 text-white sm:py-26"
    >
      <div
        className={`section-reveal relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'section-reveal-visible' : 'section-reveal-hidden'
        }`}
      >
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/75">
            {t.lead}
          </p>
        </div>

        {/* Verified engineering metrics strip */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-y border-white/12 py-8 lg:grid-cols-4">
          {t.metrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="text-3xl font-bold text-[#57DCC5] tabular-nums sm:text-4xl">
                {metric.value}
              </p>
              <p className="text-sm text-white/75">{metric.label}</p>
            </div>
          ))}
        </div>

        {/* Interactive Request Flow Pipeline */}
        <div className="mt-10 rounded-3xl border border-white/12 bg-white/[0.03] p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {PIPELINE_TAGS.map((node, idx) => {
              const Icon = LAYER_ICONS[idx];
              const isSelected = activeLayer === idx;
              return (
                <button
                  key={node.en}
                  type="button"
                  onClick={() => setActiveLayer(idx)}
                  onMouseEnter={() => setActiveLayer(idx)}
                  aria-pressed={isSelected}
                  className={`flex items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-xs font-bold transition-all cursor-pointer sm:text-sm ${
                    isSelected
                      ? 'border-[#57DCC5]/65 bg-[#57DCC5]/16 text-[#57DCC5] shadow-[0_0_24px_-6px_rgba(87,220,197,0.45)]'
                      : 'border-white/10 bg-white/[0.03] text-white/75 hover:border-white/25 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{isArabic ? node.ar : node.en}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Layer Architecture Cards synchronized with Pipeline */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {t.layers.map((layer, index) => {
            const Icon = LAYER_ICONS[index];
            const isSelected = activeLayer === index;
            return (
              <article
                key={layer.title}
                onMouseEnter={() => setActiveLayer(index)}
                onClick={() => setActiveLayer(index)}
                className={`rounded-2xl border p-6 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-[#57DCC5]/60 bg-white/[0.08] shadow-[0_18px_40px_-16px_rgba(87,220,197,0.22)]'
                    : 'border-white/12 bg-white/[0.03] hover:border-white/25'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isSelected
                        ? 'bg-[#57DCC5] text-[#08131D]'
                        : 'bg-[#57DCC5]/15 text-[#57DCC5]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-white">
                    {layer.title}
                  </h3>
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-white/78">
                  {layer.detail}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
