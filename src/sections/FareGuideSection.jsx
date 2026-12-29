import { useState } from 'react';
import { Calculator } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useInView } from '../hooks/useInView';
import { TRANSLATIONS } from '../data/translations';
import { OFFICIAL_TARIFF_TABS } from '../data/portSaidTransit';

const TAB_KEYS = ['internal', 'taxi', 'intercity'];
const TRIP_MULTIPLIERS = [
  { count: 1, ar: 'رحلة واحدة', en: '1 trip' },
  { count: 2, ar: 'ذهاب وعودة (×2)', en: 'Round trip (×2)' },
  { count: 10, ar: 'أسبوع عمل (×10)', en: 'Work week (×10)' },
];

export function FareGuideSection() {
  const { lang, isArabic } = useLanguage();
  const t = TRANSLATIONS[lang].fares;
  const currency = TRANSLATIONS[lang].phone.currency;
  const [sectionRef, isVisible] = useInView();

  const [activeTab, setActiveTab] = useState('internal');
  const [multiplier, setMultiplier] = useState(1);
  const currentTab = OFFICIAL_TARIFF_TABS[activeTab];

  return (
    <section
      id="fares"
      ref={sectionRef}
      className="border-y border-[#DCE5EC] bg-[#F5F8FA] py-18 sm:py-24"
    >
      <div
        className={`section-reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'section-reveal-visible' : 'section-reveal-hidden'
        }`}
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#162A3B] sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#526677]">
              {t.lead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.title}
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#DCE5EC] bg-white p-1.5 shadow-xs"
          >
            {TAB_KEYS.map((key) => {
              const tab = OFFICIAL_TARIFF_TABS[key];
              const isSelected = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(key)}
                  className={`rounded-xl px-4 py-2 text-sm font-bold transition-all active:scale-[0.98] cursor-pointer ${
                    isSelected
                      ? 'bg-[#162A3B] text-white shadow-sm'
                      : 'text-[#526677] hover:bg-[#F5F8FA] hover:text-[#162A3B]'
                  }`}
                >
                  {isArabic ? tab.labelAr : tab.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Commuter Fare Multiplier Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE5EC] bg-white px-4 py-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#162A3B]">
            <Calculator className="h-4 w-4 text-[#007E78]" aria-hidden="true" />
            <span>
              {isArabic
                ? 'احسب ميزانية تنقلك تلقائيًا:'
                : 'Estimate your commute budget:'}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {TRIP_MULTIPLIERS.map((item) => {
              const active = multiplier === item.count;
              return (
                <button
                  key={item.count}
                  type="button"
                  onClick={() => setMultiplier(item.count)}
                  aria-pressed={active}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    active
                      ? 'bg-[#007E78] text-white shadow-xs'
                      : 'bg-[#F5F8FA] text-[#526677] hover:bg-[#E8F6F4] hover:text-[#007E78]'
                  }`}
                >
                  {isArabic ? item.ar : item.en}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={`${activeTab}-${multiplier}`}
          className="animate-step-swap mt-5 overflow-hidden rounded-3xl border border-[#DCE5EC] bg-white shadow-xs"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-start">
              <thead>
                <tr className="border-b border-[#DCE5EC] bg-[#F8FAFC] text-xs font-bold text-[#526677]">
                  <th className="px-6 py-4 text-start">{t.colRoute}</th>
                  <th className="px-6 py-4 text-start">{t.colScope}</th>
                  <th className="px-6 py-4 text-end">{t.colFare}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EEF3]">
                {currentTab.rows.map((row) => {
                  const total = row.fare * multiplier;
                  return (
                    <tr
                      key={row.nameEn}
                      className="group transition-colors hover:bg-[#E8F6F4]/40"
                    >
                      <td className="px-6 py-4 text-sm font-semibold text-[#162A3B] group-hover:text-[#0A575B]">
                        {isArabic ? row.nameAr : row.nameEn}
                      </td>
                      <td className="px-6 py-4 text-sm text-[#526677]">
                        {isArabic ? row.scopeAr : row.scopeEn}
                      </td>
                      <td className="px-6 py-4 text-end">
                        <span className="inline-flex items-baseline gap-1.5 text-base font-bold text-[#007E78] tabular-nums">
                          {isArabic
                            ? `${total.toFixed(2)} ${currency}`
                            : `${currency} ${total.toFixed(2)}`}
                        </span>
                        {multiplier > 1 && (
                          <span className="mt-0.5 block text-[11px] font-medium text-[#7A8B99] tabular-nums">
                            {isArabic
                              ? `(${row.fare.toFixed(1)} × ${multiplier})`
                              : `(${row.fare.toFixed(1)} × ${multiplier})`}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
