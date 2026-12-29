import { useState } from 'react';
import { CheckCircle2, Radio, ShieldCheck, Wallet } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { TRANSLATIONS } from '../data/translations';
import { GOVERNORATE_LIST, GOVERNORATE_NETWORKS } from '../data/portSaidTransit';
import { TapPayPhoneDemo } from '../components/TapPayPhoneDemo';

const QUICK_GOV_IDS = ['port_said', 'cairo', 'alex', 'giza'];

export function HeroSection({
  selectedGovId,
  onSelectGov,
  selectedRouteId,
  onSelectRoute,
  onNotify,
}) {
  const { lang, isArabic } = useLanguage();
  const t = TRANSLATIONS[lang].hero;
  const phoneT = TRANSLATIONS[lang].phone;

  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [pulsePayButton, setPulsePayButton] = useState(false);
  const [telemetry, setTelemetry] = useState({
    nfcState: 'ready', // 'ready' | 'processing' | 'issued' | 'topup'
    lastDelta: null,
    balance: 145.0,
    ticketCode: null,
  });

  const activeGov =
    GOVERNORATE_NETWORKS[selectedGovId] || GOVERNORATE_NETWORKS.port_said;
  const activeRoute =
    activeGov.routes.find((r) => r.id === selectedRouteId) ||
    activeGov.routes[0];

  const proofPoints = [t.proofRoutes, t.proofFare, t.proofTicket];

  const handleStageMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: +(-y * 5).toFixed(2),
      ry: +(x * 6).toFixed(2),
    });
  };

  const handleStageMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const handlePrimaryTryClick = () => {
    setPulsePayButton(false);
    window.requestAnimationFrame(() => setPulsePayButton(true));
    const sim = document.getElementById('simulator');
    if (sim && window.innerWidth < 1024) {
      sim.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const nfcStatusLabel = (() => {
    if (telemetry.nfcState === 'processing') {
      return isArabic ? 'جاري التوثيق الذري...' : 'Authorizing RPC...';
    }
    if (telemetry.nfcState === 'issued' && telemetry.ticketCode) {
      return isArabic
        ? `تذكرة ${telemetry.ticketCode} نشطة`
        : `Ticket ${telemetry.ticketCode} live`;
    }
    if (telemetry.nfcState === 'topup') {
      return isArabic ? 'تم الشحن فورًا' : 'Wallet topped up';
    }
    return isArabic ? 'جاهز للدفع باللمس' : 'Tap & Pay ready';
  })();

  return (
    <section
      id="top"
      className="tapway-hero-stage relative overflow-x-clip border-b border-white/10 pt-10 pb-18 text-white sm:pt-14 sm:pb-24"
    >
      {/* Subtle architectural GPS signal paths in background (earned transit motif) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      >
        <defs>
          <linearGradient id="mintPulse" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#57DCC5" stopOpacity="0" />
            <stop offset="50%" stopColor="#57DCC5" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#57DCC5" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Fine maritime coordinate grid */}
        <g stroke="rgba(255,255,255,0.035)" strokeWidth="1">
          <line x1="0" y1="180" x2="1440" y2="180" />
          <line x1="0" y1="380" x2="1440" y2="380" />
          <line x1="0" y1="580" x2="1440" y2="580" />
          <line x1="360" y1="0" x2="360" y2="760" />
          <line x1="720" y1="0" x2="720" y2="760" />
          <line x1="1080" y1="0" x2="1080" y2="760" />
        </g>
        {/* Base subtle corridor tracks */}
        <path
          d="M -60 540 C 260 510, 440 310, 740 340 S 1180 260, 1510 130"
          fill="none"
          stroke="rgba(87,220,197,0.12)"
          strokeWidth="1.5"
        />
        <path
          d="M -40 240 C 280 270, 520 460, 860 440 S 1220 530, 1500 480"
          fill="none"
          stroke="rgba(0,126,120,0.18)"
          strokeWidth="1.5"
        />
        {/* Live traveling GPS signal pulses */}
        <path
          d="M -60 540 C 260 510, 440 310, 740 340 S 1180 260, 1510 130"
          fill="none"
          stroke="url(#mintPulse)"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="animate-signal-line"
        />
        <path
          d="M -40 240 C 280 270, 520 460, 860 440 S 1220 530, 1500 480"
          fill="none"
          stroke="url(#mintPulse)"
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-signal-line-slow"
        />
      </svg>

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Editorial Copy & Interactive City Quick-Switcher */}
        <div className="lg:col-span-6">
          {/* Interactive Governorate Quick-Switch Bar with active glow state */}
          <div
            role="group"
            aria-label={isArabic ? 'تبديل المحافظة السريع' : 'Quick governorate switch'}
            className="animate-hero-reveal mb-6 inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/12 bg-white/[0.04] p-1.5 backdrop-blur-sm"
          >
            {QUICK_GOV_IDS.map((id) => {
              const gov = GOVERNORATE_LIST.find((g) => g.id === id);
              if (!gov) return null;
              const isSelected = gov.id === activeGov.id;
              return (
                <button
                  key={gov.id}
                  type="button"
                  onClick={() => onSelectGov(gov.id)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#57DCC5] text-[#08131D] shadow-[0_0_20px_rgba(87,220,197,0.42)]'
                      : 'text-white/75 hover:bg-white/8 hover:text-white'
                  }`}
                >
                  {gov.isGpsPilot && (
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSelected ? 'bg-[#08131D]' : 'bg-[#57DCC5]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{isArabic ? gov.nameAr : gov.nameEn}</span>
                </button>
              );
            })}
          </div>

          <h1 className="animate-hero-reveal max-w-xl text-4xl font-bold leading-[1.14] tracking-tight text-white sm:text-5xl lg:text-[54px]">
            {t.headline}
          </h1>

          <p className="animate-hero-reveal-delay-1 mt-5 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
            {t.lead}
          </p>

          <div className="animate-hero-reveal-delay-2 mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={handlePrimaryTryClick}
              className="tapway-luminous-cta inline-flex items-center justify-center rounded-2xl px-6 py-3.5 text-sm font-bold text-white cursor-pointer sm:text-base"
            >
              {t.primaryCta}
            </button>
            <a
              href="#corridors"
              className="inline-flex items-center justify-center rounded-2xl border border-white/18 bg-white/[0.05] px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:border-[#57DCC5]/60 hover:bg-white/[0.1] sm:text-base"
            >
              {t.secondaryCta}
            </a>
          </div>

          <ul className="animate-hero-reveal-delay-2 mt-10 grid grid-cols-1 gap-3 border-t border-white/12 pt-7 sm:grid-cols-3">
            {proofPoints.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm font-medium text-white/80"
              >
                <CheckCircle2
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#57DCC5]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive 3D Spatial Phone Stage + Live Reactive Telemetry Rail */}
        <div
          className="flex flex-col items-center justify-center gap-5 lg:col-span-6 xl:flex-row xl:items-center"
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
        >
          {/* Interactive 3D Tilting Phone Container */}
          <div
            style={{
              transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="w-full max-w-[348px] shrink-0"
          >
            <TapPayPhoneDemo
              selectedGovId={selectedGovId}
              onSelectGov={onSelectGov}
              selectedRouteId={selectedRouteId}
              onSelectRoute={onSelectRoute}
              onNotify={onNotify}
              onTelemetryChange={setTelemetry}
              pulsePayButton={pulsePayButton}
            />
          </div>

          {/* Non-overlapping Live Reactive Glass Telemetry Rail */}
          <div className="grid w-full max-w-[348px] grid-cols-1 gap-3.5 sm:grid-cols-2 xl:w-48 xl:max-w-none xl:grid-cols-1">
            {/* Panel 1: Live NFC Signal Card */}
            <div className="tapway-glass-panel animate-float-a rounded-2xl p-3.5">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#57DCC5]/18 text-[#57DCC5]">
                  <span
                    className="animate-nfc-wave absolute inset-0 rounded-xl border border-[#57DCC5]/60"
                    aria-hidden="true"
                  />
                  <Radio className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#57DCC5]">
                    TapWay NFC
                  </p>
                  <p className="truncate text-xs font-bold text-white">
                    {nfcStatusLabel}
                  </p>
                </div>
              </div>
            </div>

            {/* Panel 2: Live Route & Atomic Balance Card */}
            <div className="tapway-glass-panel animate-float-b rounded-2xl p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#57DCC5]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isArabic ? activeGov.nameAr : activeGov.nameEn}</span>
                </span>
                <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-bold text-white tabular-nums">
                  {activeRoute.code}
                </span>
              </div>

              <p className="mt-2 truncate text-xs font-bold text-white">
                {isArabic ? activeRoute.nameAr : activeRoute.nameEn}
              </p>

              <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2 text-[11px]">
                <span className="inline-flex items-center gap-1 text-white/75">
                  <Wallet className="h-3 w-3 text-[#57DCC5]" aria-hidden="true" />
                  <span className="tabular-nums">
                    {isArabic
                      ? `${telemetry.balance.toFixed(2)} ${phoneT.currency}`
                      : `${phoneT.currency} ${telemetry.balance.toFixed(2)}`}
                  </span>
                </span>
                {telemetry.lastDelta ? (
                  <span
                    dir="ltr"
                    className={`font-bold tabular-nums ${
                      telemetry.lastDelta.startsWith('+')
                        ? 'text-[#57DCC5]'
                        : 'text-amber-300'
                    }`}
                  >
                    {telemetry.lastDelta}
                  </span>
                ) : (
                  <span className="font-bold text-[#57DCC5] tabular-nums">
                    {isArabic
                      ? `${activeRoute.fareEgp.toFixed(1)} ${phoneT.currency}`
                      : `${phoneT.currency} ${activeRoute.fareEgp.toFixed(1)}`}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
