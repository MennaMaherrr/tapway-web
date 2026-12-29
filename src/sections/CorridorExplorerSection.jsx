import { useMemo, useState } from 'react';
import { Clock, MapPin, Navigation, Search, Ticket } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useInView } from '../hooks/useInView';
import { TRANSLATIONS } from '../data/translations';
import { GOVERNORATE_LIST, GOVERNORATE_NETWORKS } from '../data/portSaidTransit';

function GovernorateMapBackdrop({ govId, isArabic, t }) {
  if (govId === 'port_said') {
    return (
      <>
        <rect width="600" height="340" rx="18" fill="#D4E8F0" />
        <path
          d="M 28 42 L 385 68 L 408 148 L 392 316 L 34 316 Z"
          fill="#F5F8FA"
          stroke="#C5D7E2"
          strokeWidth="2"
        />
        <path
          d="M 455 76 L 575 94 L 575 316 L 444 316 L 436 160 Z"
          fill="#F5F8FA"
          stroke="#C5D7E2"
          strokeWidth="2"
        />
        <g stroke="#E3ECF2" strokeWidth="1">
          <line x1="80" y1="70" x2="80" y2="305" />
          <line x1="160" y1="70" x2="160" y2="305" />
          <line x1="240" y1="70" x2="240" y2="305" />
          <line x1="320" y1="70" x2="320" y2="305" />
          <line x1="45" y1="140" x2="395" y2="140" />
          <line x1="45" y1="220" x2="395" y2="220" />
        </g>
        <text x="135" y="92" fill="#647787" fontSize="13" fontWeight="700">
          {t.portSaidLabel}
        </text>
        <text
          x="417"
          y="232"
          fill="#0E5A70"
          fontSize="12"
          fontWeight="700"
          transform="rotate(-86 417 232)"
        >
          {t.canalLabel}
        </text>
        <text x="485" y="128" fill="#647787" fontSize="13" fontWeight="700">
          {t.portFouadLabel}
        </text>
      </>
    );
  }

  if (govId === 'cairo' || govId === 'giza') {
    const isGiza = govId === 'giza';
    return (
      <>
        <rect width="600" height="340" rx="18" fill="#F2F6F9" />
        <g stroke="#E1EAF0" strokeWidth="1">
          <line x1="110" y1="18" x2="110" y2="322" />
          <line x1="220" y1="18" x2="220" y2="322" />
          <line x1="330" y1="18" x2="330" y2="322" />
          <line x1="440" y1="18" x2="440" y2="322" />
          <line x1="20" y1="90" x2="580" y2="90" />
          <line x1="20" y1="175" x2="580" y2="175" />
          <line x1="20" y1="260" x2="580" y2="260" />
        </g>
        {/* Flowing Nile River */}
        <path
          d={
            isGiza
              ? 'M 472 0 C 455 95, 430 165, 442 245 S 465 305, 455 340'
              : 'M 218 0 C 202 95, 224 165, 206 245 S 182 305, 192 340'
          }
          fill="none"
          stroke="#C4E1EE"
          strokeWidth="36"
          strokeLinecap="round"
        />
        <path
          d={
            isGiza
              ? 'M 472 0 C 455 95, 430 165, 442 245 S 465 305, 455 340'
              : 'M 218 0 C 202 95, 224 165, 206 245 S 182 305, 192 340'
          }
          fill="none"
          stroke="#AED5E6"
          strokeWidth="16"
          strokeLinecap="round"
        />
        {/* Gezira / Zamalek island */}
        <ellipse
          cx={isGiza ? 444 : 212}
          cy="152"
          rx="7"
          ry="24"
          fill="#F2F6F9"
          stroke="#9CC6D8"
          strokeWidth="1.5"
        />
        <text
          x={isArabic ? 560 : 34}
          y="42"
          fill="#526677"
          fontSize="14"
          fontWeight="700"
        >
          {isGiza
            ? isArabic
              ? 'الجيزة وأكتوبر'
              : 'Giza & 6th of October'
            : isArabic
              ? 'القاهرة الكبرى'
              : 'Greater Cairo'}
        </text>
        <text
          x={isGiza ? 448 : 214}
          y="292"
          fill="#0E5A70"
          fontSize="11.5"
          fontWeight="700"
          textAnchor="middle"
        >
          {isArabic ? 'نهر النيل' : 'Nile River'}
        </text>
      </>
    );
  }

  if (govId === 'alex') {
    return (
      <>
        <rect width="600" height="340" rx="18" fill="#CBE5F0" />
        {/* Alexandria Mediterranean Coastline & Corniche */}
        <path
          d="M 0 218 C 140 165, 290 112, 470 68 L 600 40 L 600 340 L 0 340 Z"
          fill="#F5F8FA"
          stroke="#9EC8DA"
          strokeWidth="2.5"
        />
        <g stroke="#E3ECF2" strokeWidth="1">
          <line x1="140" y1="168" x2="140" y2="330" />
          <line x1="280" y1="120" x2="280" y2="330" />
          <line x1="420" y1="84" x2="420" y2="330" />
          <line x1="40" y1="255" x2="585" y2="255" />
        </g>
        <text x="155" y="72" fill="#0E5A70" fontSize="13" fontWeight="700">
          {isArabic ? 'البحر المتوسط' : 'Mediterranean Sea'}
        </text>
        <text
          x={isArabic ? 562 : 36}
          y="306"
          fill="#526677"
          fontSize="14"
          fontWeight="700"
        >
          {isArabic ? 'كورنيش الإسكندرية' : 'Alexandria Corniche'}
        </text>
      </>
    );
  }

  if (govId === 'ismailia') {
    return (
      <>
        <rect width="600" height="340" rx="18" fill="#F2F6F9" />
        {/* Suez Canal & Lake Timsah */}
        <path
          d="M 485 0 C 470 90, 505 155, 520 210 C 535 265, 490 300, 488 340 L 600 340 L 600 0 Z"
          fill="#CBE5F0"
        />
        <ellipse cx="478" cy="215" rx="46" ry="38" fill="#CBE5F0" />
        <g stroke="#E1EAF0" strokeWidth="1">
          <line x1="120" y1="20" x2="120" y2="320" />
          <line x1="240" y1="20" x2="240" y2="320" />
          <line x1="360" y1="20" x2="360" y2="320" />
          <line x1="20" y1="115" x2="455" y2="115" />
          <line x1="20" y1="225" x2="430" y2="225" />
        </g>
        <text
          x={isArabic ? 420 : 34}
          y="46"
          fill="#526677"
          fontSize="14"
          fontWeight="700"
        >
          {isArabic ? 'الإسماعيلية' : 'Ismailia'}
        </text>
        <text x="512" y="222" fill="#0E5A70" fontSize="11.5" fontWeight="700" textAnchor="middle">
          {isArabic ? 'بحيرة التمساح' : 'Lake Timsah'}
        </text>
      </>
    );
  }

  // Damietta: Mediterranean north + Nile Damietta Branch + Ras El Bar peninsula
  return (
    <>
      <rect width="600" height="340" rx="18" fill="#CBE5F0" />
      <path
        d="M 0 112 C 180 96, 360 88, 535 62 L 600 54 L 600 340 L 0 340 Z"
        fill="#F5F8FA"
        stroke="#9EC8DA"
        strokeWidth="2.5"
      />
      <path
        d="M 488 68 C 445 140, 395 198, 355 340"
        fill="none"
        stroke="#CBE5F0"
        strokeWidth="26"
        strokeLinecap="round"
      />
      <text x="200" y="54" fill="#0E5A70" fontSize="12.5" fontWeight="700">
        {isArabic ? 'البحر المتوسط • رأس البر' : 'Mediterranean • Ras El Bar'}
      </text>
      <text
        x={isArabic ? 560 : 34}
        y="306"
        fill="#526677"
        fontSize="14"
        fontWeight="700"
      >
        {isArabic ? 'دمياط وفرع النيل' : 'Damietta & Nile Branch'}
      </text>
    </>
  );
}

export function CorridorExplorerSection({
  selectedGovId,
  onSelectGov,
  selectedRouteId,
  onSelectRoute,
}) {
  const { lang, isArabic } = useLanguage();
  const t = TRANSLATIONS[lang].corridors;
  const phoneT = TRANSLATIONS[lang].phone;
  const [sectionRef, isVisible] = useInView();

  const [query, setQuery] = useState('');
  const [focusedStopIdx, setFocusedStopIdx] = useState(null);

  const activeGov =
    GOVERNORATE_NETWORKS[selectedGovId] || GOVERNORATE_NETWORKS.port_said;
  const govRoutes = activeGov.routes;

  const filteredRoutes = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return govRoutes;
    return govRoutes.filter((r) => {
      const hay = [r.code, r.nameAr, r.nameEn, ...r.stopsAr, ...r.stopsEn]
        .join(' ')
        .toLowerCase();
      return hay.includes(trimmed);
    });
  }, [query, govRoutes]);

  const activeRoute =
    filteredRoutes.find((r) => r.id === selectedRouteId) ||
    filteredRoutes[0] ||
    govRoutes[0];

  const activeStops = isArabic ? activeRoute.stopsAr : activeRoute.stopsEn;

  const handleGovSwitch = (govId) => {
    setQuery('');
    setFocusedStopIdx(null);
    onSelectGov(govId);
  };

  const handleRoutePick = (routeId) => {
    setFocusedStopIdx(null);
    onSelectRoute(routeId);
  };

  const handlePayThisLine = () => {
    onSelectRoute(activeRoute.id);
    const sim = document.getElementById('simulator');
    if (sim) {
      sim.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="corridors"
      ref={sectionRef}
      className="bg-white py-18 sm:py-24"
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

        {/* Governorate Switcher Bar */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label={t.selectGovLabel}
            className="flex flex-wrap items-center gap-2"
          >
            {GOVERNORATE_LIST.map((gov) => {
              const isSelected = gov.id === activeGov.id;
              return (
                <button
                  key={gov.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleGovSwitch(gov.id)}
                  className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-bold transition-all active:scale-[0.98] cursor-pointer ${
                    isSelected
                      ? 'border-[#007E78] bg-[#007E78] text-white shadow-[0_8px_22px_-8px_rgba(0,126,120,0.65)]'
                      : 'border-[#DCE5EC] bg-[#F5F8FA] text-[#162A3B] hover:border-[#007E78] hover:text-[#007E78]'
                  }`}
                >
                  {gov.isGpsPilot && (
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isSelected ? 'bg-[#57DCC5]' : 'bg-[#007E78]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{isArabic ? gov.nameAr : gov.nameEn}</span>
                </button>
              );
            })}
          </div>

          <span className="inline-flex items-center gap-1.5 self-start rounded-xl border border-[#57DCC5]/40 bg-[#E8F6F4] px-3 py-1.5 text-xs font-bold text-[#007E78] sm:self-auto">
            <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isArabic ? activeGov.badgeAr : activeGov.badgeEn}</span>
          </span>
        </div>

        {/* Search bar */}
        <div className="mt-5 max-w-xl">
          <label htmlFor="corridor-search" className="sr-only">
            {t.searchPlaceholder}
          </label>
          <div className="relative">
            <Search
              className={`pointer-events-none absolute top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#526677] ${
                isArabic ? 'right-4' : 'left-4'
              }`}
              aria-hidden="true"
            />
            <input
              id="corridor-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className={`w-full rounded-2xl border border-[#DCE5EC] bg-[#F5F8FA] py-3.5 text-sm text-[#162A3B] placeholder:text-[#7A8B99] transition focus:border-[#007E78] focus:bg-white focus:shadow-[0_0_0_4px_rgba(0,126,120,0.08)] ${
                isArabic ? 'pr-11 pl-4' : 'pl-11 pr-4'
              }`}
            />
          </div>
        </div>

        {filteredRoutes.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-[#DCE5EC] bg-[#F5F8FA] p-10 text-center">
            <p className="text-base font-bold text-[#162A3B]">{t.emptyTitle}</p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-4 rounded-xl bg-[#007E78] px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
            >
              {t.emptyAction}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Route selector list */}
            <div className="space-y-2.5 lg:col-span-5">
              {filteredRoutes.map((route) => {
                const isSelected = route.id === activeRoute.id;
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => handleRoutePick(route.id)}
                    aria-pressed={isSelected}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-start transition-all active:scale-[0.99] cursor-pointer ${
                      isSelected
                        ? 'border-[#162A3B] bg-[#162A3B] text-white shadow-[0_14px_30px_-14px_rgba(22,42,59,0.55)]'
                        : 'border-[#DCE5EC] bg-[#F5F8FA] text-[#162A3B] hover:border-[#007E78] hover:bg-white'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className="h-3.5 w-3.5 shrink-0 rounded-full ring-4 ring-white/25"
                        style={{ backgroundColor: route.color }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold">
                          {isArabic ? route.nameAr : route.nameEn}
                        </p>
                        <p
                          className={`mt-0.5 text-xs ${
                            isSelected ? 'text-white/75' : 'text-[#526677]'
                          }`}
                        >
                          {route.code} •{' '}
                          {isArabic ? route.categoryAr : route.categoryEn}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 text-sm font-bold tabular-nums ${
                        isSelected ? 'text-[#57DCC5]' : 'text-[#007E78]'
                      }`}
                    >
                      {isArabic
                        ? `${route.fareEgp.toFixed(1)} ${phoneT.currency}`
                        : `${phoneT.currency} ${route.fareEgp.toFixed(1)}`}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Corridor Map + Selected Route Details */}
            <div className="space-y-6 lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-[#DCE5EC] bg-[#E8F1F5] p-4 shadow-sm sm:p-5">
                <svg
                  viewBox="0 0 600 340"
                  className="h-auto w-full"
                  role="img"
                  aria-label={
                    isArabic
                      ? `خريطة مسارات ${activeGov.nameAr}`
                      : `${activeGov.nameEn} transit corridor map`
                  }
                >
                  <GovernorateMapBackdrop
                    govId={activeGov.id}
                    isArabic={isArabic}
                    t={t}
                  />

                  {/* Inactive corridors for active governorate */}
                  {govRoutes
                    .filter((r) => r.id !== activeRoute.id)
                    .map((route) => (
                      <path
                        key={route.id}
                        d={route.svgPath}
                        fill="none"
                        stroke={route.color}
                        strokeOpacity="0.24"
                        strokeWidth="4"
                        strokeLinecap="round"
                        className="cursor-pointer transition-opacity hover:opacity-80"
                        onClick={() => handleRoutePick(route.id)}
                      />
                    ))}

                  {/* Active highlighted corridor + live moving GPS beam */}
                  <path
                    d={activeRoute.svgPath}
                    fill="none"
                    stroke={activeRoute.color}
                    strokeOpacity="0.22"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <path
                    d={activeRoute.svgPath}
                    fill="none"
                    stroke={activeRoute.color}
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                  <path
                    d={activeRoute.svgPath}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity="0.9"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="animate-route-beam"
                  />

                  {/* Interactive Station Nodes + Active Stop Callout */}
                  {activeRoute.nodes.map((pt, idx) => {
                    const isStopHighlighted = focusedStopIdx === idx;
                    const stopLabel = activeStops[idx];
                    const showCallout =
                      isStopHighlighted ||
                      (focusedStopIdx === null &&
                        (idx === 0 || idx === activeRoute.nodes.length - 1));
                    const labelY = pt.y > 54 ? pt.y - 16 : pt.y + 24;
                    return (
                      <g
                        key={`${activeRoute.id}-${idx}`}
                        className="cursor-pointer"
                        onClick={() =>
                          setFocusedStopIdx((prev) => (prev === idx ? null : idx))
                        }
                      >
                        {isStopHighlighted && (
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="16"
                            fill={activeRoute.color}
                            fillOpacity="0.22"
                          />
                        )}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isStopHighlighted ? 10 : 8}
                          fill="#FFFFFF"
                          stroke={activeRoute.color}
                          strokeWidth="3.5"
                        />
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isStopHighlighted ? 4 : 3}
                          fill="#162A3B"
                        />
                        {showCallout && stopLabel && (
                          <text
                            x={Math.min(520, Math.max(80, pt.x))}
                            y={labelY}
                            textAnchor="middle"
                            fill="#162A3B"
                            fontSize="11.5"
                            fontWeight="700"
                            stroke="#FFFFFF"
                            strokeWidth="3.5"
                            paintOrder="stroke"
                          >
                            {stopLabel}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>
                <p className="mt-3 text-xs text-[#526677]">
                  {isArabic ? activeGov.noteAr : activeGov.noteEn}
                </p>
              </div>

              {/* Selected corridor stops & quick metrics */}
              <div
                key={activeRoute.id}
                className="animate-step-swap rounded-3xl border border-[#DCE5EC] bg-[#F5F8FA] p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE5EC] pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#162A3B]">
                      {activeRoute.code} —{' '}
                      {isArabic ? activeRoute.nameAr : activeRoute.nameEn}
                    </h3>
                  </div>
                  <div className="flex items-center gap-5 text-sm">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#007E78] tabular-nums">
                      <Ticket className="h-4 w-4" aria-hidden="true" />
                      {t.fareLabel}:{' '}
                      {isArabic
                        ? `${activeRoute.fareEgp.toFixed(1)} ${phoneT.currency}`
                        : `${phoneT.currency} ${activeRoute.fareEgp.toFixed(1)}`}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#3A4F61] tabular-nums">
                      <Clock className="h-4 w-4 text-[#007E78]" aria-hidden="true" />
                      ~{activeRoute.minutes} {phoneT.minutes}
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-bold text-[#526677]">
                    {t.stopsHeading}
                  </p>
                  <ol className="mt-3 flex flex-wrap items-center gap-2">
                    {activeStops.map((stop, index) => {
                      const isFocused = focusedStopIdx === index;
                      return (
                        <li key={stop}>
                          <button
                            type="button"
                            onMouseEnter={() => setFocusedStopIdx(index)}
                            onMouseLeave={() => setFocusedStopIdx(null)}
                            onClick={() =>
                              setFocusedStopIdx((prev) =>
                                prev === index ? null : index
                              )
                            }
                            className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                              isFocused
                                ? 'border-[#007E78] bg-[#162A3B] text-white'
                                : 'border-[#DCE5EC] bg-white text-[#162A3B] hover:border-[#007E78]'
                            }`}
                          >
                            <MapPin
                              className={`h-3.5 w-3.5 ${
                                isFocused ? 'text-[#57DCC5]' : 'text-[#007E78]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{stop}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={handlePayThisLine}
                    className="rounded-xl bg-[#007E78] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0A575B] active:scale-[0.98] cursor-pointer"
                  >
                    {t.payThisLine}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
