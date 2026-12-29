import { useState } from 'react';
import {
  Bell,
  Bus,
  CheckCircle2,
  Copy,
  CreditCard,
  Globe,
  MapPin,
  Navigation,
  QrCode,
  Shield,
  User,
  Wallet,
  Wifi,
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useInView } from '../hooks/useInView';
import { TRANSLATIONS } from '../data/translations';

const SCREEN_KEYS = ['wallet', 'tracking', 'ticket', 'profile'];
const SCREEN_ICONS = {
  wallet: Wallet,
  tracking: Navigation,
  ticket: QrCode,
  profile: User,
};

function ShowcaseQrGrid() {
  const cells = [];
  for (let r = 0; r < 9; r += 1) {
    for (let c = 0; c < 9; c += 1) {
      const inFinder = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
      const isBorder =
        inFinder &&
        (r === 0 ||
          r === 2 ||
          r === 6 ||
          r === 8 ||
          c === 0 ||
          c === 2 ||
          c === 6 ||
          c === 8 ||
          (r === 1 && c === 1) ||
          (r === 1 && c === 7) ||
          (r === 7 && c === 1));
      const filled = inFinder ? isBorder : (r * 11 + c * 5) % 3 === 0 || (r + c) % 4 === 0;
      if (filled) {
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={8 + c * 10}
            y={8 + r * 10}
            width="8.2"
            height="8.2"
            rx="1.5"
            fill="#162A3B"
          />
        );
      }
    }
  }
  return (
    <svg viewBox="0 0 106 106" className="h-24 w-24" aria-hidden="true">
      <rect width="106" height="106" rx="12" fill="#FFFFFF" />
      {cells}
    </svg>
  );
}

export function AppShowcaseSection({ onNotify }) {
  const { lang, isArabic } = useLanguage();
  const t = TRANSLATIONS[lang].showcase;
  const [sectionRef, isVisible] = useInView();
  const [activeScreen, setActiveScreen] = useState('wallet');

  const currentTab = t.screens[activeScreen];

  const handleCopyTicket = () => {
    try {
      navigator.clipboard?.writeText('TW-150423');
    } catch {
      // Clipboard may be unavailable in non-HTTPS contexts
    }
    onNotify?.({
      type: 'success',
      title: isArabic ? 'تم نسخ رمز التذكرة' : 'Ticket code copied',
      subtitle: 'TW-150423',
    });
  };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="border-b border-[#DCE5EC] bg-[#F5F8FA] py-20 sm:py-26"
    >
      <div
        className={`section-reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'section-reveal-visible' : 'section-reveal-hidden'
        }`}
      >
        <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#162A3B] sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#526677]">
              {t.lead}
            </p>
          </div>

          {/* 4-Screen Interactive Tab Switcher */}
          <div
            role="tablist"
            aria-label={t.title}
            className="inline-flex shrink-0 flex-wrap gap-1.5 rounded-2xl border border-[#DCE5EC] bg-white p-1.5 shadow-xs sm:flex-nowrap"
          >
            {SCREEN_KEYS.map((key) => {
              const Icon = SCREEN_ICONS[key];
              const isSelected = activeScreen === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveScreen(key)}
                  className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold transition-all active:scale-[0.98] cursor-pointer sm:text-sm ${
                    isSelected
                      ? 'bg-[#162A3B] text-white shadow-sm'
                      : 'text-[#526677] hover:bg-[#F5F8FA] hover:text-[#162A3B]'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${isSelected ? 'text-[#57DCC5]' : 'text-[#007E78]'}`}
                    aria-hidden="true"
                  />
                  <span>{t.screens[key].tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Showcase Stage */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 rounded-[32px] border border-[#DCE5EC] bg-white p-6 shadow-[0_24px_60px_-28px_rgba(22,42,59,0.18)] sm:p-10 lg:grid-cols-12">
          {/* Interactive App Phone Frame */}
          <div className="flex justify-center lg:col-span-5">
            <div className="relative w-full max-w-[328px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[40px] opacity-65 blur-2xl"
                style={{
                  background:
                    'radial-gradient(60% 60% at 50% 50%, rgba(0, 126, 120, 0.22) 0%, transparent 72%)',
                }}
              />
              <div className="relative overflow-hidden rounded-[34px] border-[6px] border-[#162A3B] bg-[#F5F8FA] shadow-xl">
                {/* Status Bar */}
                <div className="flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[11px] font-bold text-[#162A3B]">
                  <span className="tabular-nums">9:41</span>
                  <span className="h-3.5 w-18 rounded-full bg-[#162A3B]" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Wifi className="h-3 w-3" aria-hidden="true" />
                    100%
                  </span>
                </div>

                {/* Screen Viewport */}
                <div key={activeScreen} className="animate-step-swap min-h-[410px] px-4 pt-2 pb-4">
                  {activeScreen === 'wallet' && (
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-[#162A3B]">
                          {isArabic ? 'محفظتي' : 'My Wallet'}
                        </h3>
                        <span className="rounded-lg bg-[#E8F6F4] px-2 py-0.5 text-[10px] font-bold text-[#007E78]">
                          TapWay Pay
                        </span>
                      </div>

                      <div className="tapway-card-gradient rounded-2xl p-4 text-white">
                        <p className="text-[11px] text-white/75">
                          {isArabic ? 'الرصيد المتاح' : 'Available balance'}
                        </p>
                        <p className="mt-1 text-2xl font-bold tabular-nums">
                          {isArabic ? '671.00 ج.م' : 'EGP 671.00'}
                        </p>
                        <div className="mt-3.5 flex gap-2">
                          <span className="flex-1 rounded-xl bg-[#57DCC5] py-1.5 text-center text-[11px] font-bold text-[#162A3B]">
                            {isArabic ? '+ شحن الرصيد' : '+ Add money'}
                          </span>
                          <span className="flex-1 rounded-xl border border-white/20 bg-white/10 py-1.5 text-center text-[11px] font-bold text-white">
                            {isArabic ? 'إدارة البطاقة' : 'Manage card'}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between rounded-2xl border border-[#DCE5EC] bg-white p-3">
                        <div className="flex items-center gap-2.5">
                          <span className="rounded-lg bg-[#EEF4F6] px-2 py-1 text-[10px] font-extrabold text-[#162A3B]">
                            VISA
                          </span>
                          <div>
                            <p className="text-xs font-bold text-[#162A3B]">
                              {isArabic ? 'بطاقة •• 4242' : 'Card •• 4242'}
                            </p>
                            <p className="text-[10px] text-[#7A8B99]">
                              {isArabic ? 'تنتهي 12/28 • الافتراضية' : 'Expires 12/28 • Default'}
                            </p>
                          </div>
                        </div>
                        <CreditCard className="h-4 w-4 text-[#007E78]" aria-hidden="true" />
                      </div>

                      <div className="space-y-2">
                        <p className="text-[11px] font-bold text-[#7A8B99]">
                          {isArabic ? 'آخر المعاملات' : 'Recent activity'}
                        </p>
                        <div className="flex items-center justify-between rounded-xl border border-[#DCE5EC] bg-white px-3 py-2.5 text-xs">
                          <div>
                            <p className="font-bold text-[#162A3B]">
                              {isArabic ? 'شحن رصيد للمحفظة' : 'Wallet top-up'}
                            </p>
                            <p className="text-[10px] text-[#7A8B99]">
                              {isArabic ? 'فيزا 4242 • اليوم' : 'VISA 4242 • Today'}
                            </p>
                          </div>
                          <span className="font-bold text-[#007E78] tabular-nums">
                            {isArabic ? '+100.00 ج.م' : '+100.00'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between rounded-xl border border-[#DCE5EC] bg-white px-3 py-2.5 text-xs">
                          <div>
                            <p className="font-bold text-[#162A3B]">
                              {isArabic ? 'رحلة مواصلات • PS-02' : 'Transit fare • PS-02'}
                            </p>
                            <p className="text-[10px] text-[#7A8B99]">
                              {isArabic ? 'الأمين — المعدية' : 'Al Amin — Ferry'}
                            </p>
                          </div>
                          <span className="font-bold text-[#162A3B] tabular-nums">
                            {isArabic ? '-6.00 ج.م' : '-6.00'}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeScreen === 'tracking' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-[#162A3B]">
                          {isArabic ? 'الخطوط والمحطات' : 'Routes & Stops'}
                        </h3>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F6F4] px-2 py-0.5 text-[10px] font-bold text-[#007E78]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#007E78]" />
                          GPS Live
                        </span>
                      </div>

                      {/* Mini Port Said GPS Map */}
                      <div className="overflow-hidden rounded-2xl border border-[#DCE5EC] bg-[#D4E8F0] p-2">
                        <svg viewBox="0 0 280 140" className="h-auto w-full" aria-hidden="true">
                          <rect width="280" height="140" rx="12" fill="#D4E8F0" />
                          <path d="M 8 12 L 185 24 L 194 132 L 8 132 Z" fill="#F5F8FA" />
                          <path d="M 218 24 L 272 30 L 272 132 L 212 132 Z" fill="#F5F8FA" />
                          <path d="M 32 106 C 72 82, 118 68, 178 62" fill="none" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
                          <path d="M 150 66 C 185 68, 215 72, 248 84" fill="none" stroke="#007E78" strokeWidth="4" strokeLinecap="round" />
                          <path d="M 32 106 C 72 82, 118 68, 178 62" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" className="animate-route-beam" />
                          <circle cx="32" cy="106" r="5" fill="#162A3B" stroke="#57DCC5" strokeWidth="2.5" />
                          <circle cx="178" cy="62" r="5" fill="#007E78" stroke="#FFFFFF" strokeWidth="2" />
                          <circle cx="248" cy="84" r="5" fill="#007E78" stroke="#FFFFFF" strokeWidth="2" />
                        </svg>
                      </div>

                      {/* Nearest Stop Card */}
                      <div className="rounded-2xl border border-[#DCE5EC] bg-white p-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs font-bold text-[#162A3B]">
                              {isArabic ? 'الميناء البري • بورسعيد' : 'Port Said Bus Terminal'}
                            </p>
                            <p className="mt-0.5 text-[10px] text-[#7A8B99]">
                              {isArabic ? '300 م • ~4 د سيرًا' : '300 m away • ~4 min walk'}
                            </p>
                          </div>
                          <MapPin className="h-4 w-4 text-[#007E78]" aria-hidden="true" />
                        </div>

                        <div className="mt-3 space-y-2 border-t border-[#EDF2F6] pt-2.5 text-[11px]">
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 font-bold text-[#162A3B]">
                              <span className="rounded bg-[#E8F6F4] px-1.5 py-0.5 text-[10px] text-[#007E78]">
                                PS-01
                              </span>
                              <span>{isArabic ? 'سرفيس الاستثمار' : 'Investment Line'}</span>
                            </span>
                            <span className="font-bold text-[#007E78] tabular-nums">
                              {isArabic ? '~4 د' : '~4 min'}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 font-bold text-[#162A3B]">
                              <span className="rounded bg-[#E8F6F4] px-1.5 py-0.5 text-[10px] text-[#007E78]">
                                PS-PF
                              </span>
                              <span>{isArabic ? 'مباشر بورفؤاد' : 'Port Fouad Direct'}</span>
                            </span>
                            <span className="font-bold text-[#007E78] tabular-nums">
                              {isArabic ? '~7 د' : '~7 min'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeScreen === 'ticket' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-[#162A3B]">
                          {isArabic ? 'تفاصيل الرحلة' : 'Trip Details'}
                        </h3>
                        <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[10px] font-bold text-[#047857]">
                          {isArabic ? 'مكتملة' : 'Completed'}
                        </span>
                      </div>

                      <div className="overflow-hidden rounded-3xl border border-[#DCE5EC] bg-white shadow-sm">
                        <div className="tapway-card-gradient p-3.5 text-white">
                          <div className="flex items-center justify-between">
                            <span className="rounded-md bg-white/15 px-2 py-0.5 text-[10px] font-bold text-[#57DCC5]">
                              PS-QB
                            </span>
                            <Bus className="h-4 w-4 text-[#57DCC5]" aria-hidden="true" />
                          </div>
                          <p className="mt-2.5 text-xs font-bold leading-snug">
                            {isArabic
                              ? 'بورسعيد ← القابوطي الجديد / 44 عمارة'
                              : 'Port Said → El Qabuty El Gedid'}
                          </p>
                          <p className="mt-1 text-[10px] text-white/75 tabular-nums">
                            {isArabic ? '25 ديسمبر • 8:11 ص • 11.00 ج.م' : '25 Dec • 8:11 AM • EGP 11.00'}
                          </p>
                        </div>

                        <div className="relative flex items-center py-2.5">
                          <span className="ticket-notch-left" aria-hidden="true" />
                          <div className="mx-3 w-full border-t border-dashed border-[#CBD7E1]" />
                          <span className="ticket-notch-right" aria-hidden="true" />
                        </div>

                        <div className="flex flex-col items-center px-4 pb-4 text-center">
                          <p className="text-[11px] font-bold text-[#162A3B]">
                            {isArabic ? 'تذكرة الصعود الرقمية' : 'Digital boarding pass'}
                          </p>
                          <div className="mt-2 rounded-2xl border-2 border-[#007E78]/25 bg-[#F5F8FA] p-2">
                            <ShowcaseQrGrid />
                          </div>
                          <button
                            type="button"
                            onClick={handleCopyTicket}
                            className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[#E8F6F4] px-3 py-1 font-mono text-xs font-bold text-[#007E78] transition hover:bg-[#D5EFEA] cursor-pointer"
                          >
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span dir="ltr">TW-150423</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeScreen === 'profile' && (
                    <div className="space-y-3">
                      <h3 className="text-sm font-bold text-[#162A3B]">
                        {isArabic ? 'حسابي' : 'My Profile'}
                      </h3>

                      <div className="tapway-card-gradient rounded-2xl p-4 text-white">
                        <div className="flex items-center gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#57DCC5] text-sm font-extrabold text-[#162A3B]">
                            MA
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold">Menna Maher</p>
                            <p className="truncate text-[10px] text-white/75">
                              {isArabic ? 'الشرق، بورسعيد • #6D259F7A' : 'El Sharq, Port Said • #6D259F7A'}
                            </p>
                          </div>
                        </div>
                        <div className="mt-3.5 grid grid-cols-2 gap-2 rounded-xl bg-white/10 p-2.5 text-center">
                          <div>
                            <p className="text-[10px] text-white/70">
                              {isArabic ? 'الرحلات المكتملة' : 'Completed trips'}
                            </p>
                            <p className="text-sm font-bold tabular-nums">12</p>
                          </div>
                          <div className="border-s border-white/15">
                            <p className="text-[10px] text-white/70">
                              {isArabic ? 'الرصيد الحالي' : 'Balance'}
                            </p>
                            <p className="text-sm font-bold text-[#57DCC5] tabular-nums">
                              {isArabic ? '671 ج.م' : 'EGP 671'}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="divide-y divide-[#EDF2F6] overflow-hidden rounded-2xl border border-[#DCE5EC] bg-white text-xs">
                        {[
                          { icon: Globe, ar: 'اللغة • العربية / EN', en: 'Language • Arabic / EN' },
                          { icon: Shield, ar: 'الأمان والخصوصية', en: 'Security & Privacy' },
                          { icon: Bell, ar: 'إشعارات الرحلات', en: 'Trip Notifications' },
                        ].map((item) => {
                          const RowIcon = item.icon;
                          return (
                            <div key={item.en} className="flex items-center gap-2.5 px-3.5 py-2.5 font-semibold text-[#162A3B]">
                              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E8F6F4] text-[#007E78]">
                                <RowIcon className="h-3.5 w-3.5" aria-hidden="true" />
                              </span>
                              <span>{isArabic ? item.ar : item.en}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Synchronized Interactive Bottom Navigation inside Phone */}
                <div className="grid grid-cols-4 border-t border-[#DCE5EC] bg-white px-2 py-2">
                  {SCREEN_KEYS.map((key) => {
                    const NavIcon = SCREEN_ICONS[key];
                    const active = activeScreen === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveScreen(key)}
                        className={`flex flex-col items-center gap-0.5 rounded-xl py-1 text-[10px] font-bold transition cursor-pointer ${
                          active
                            ? 'bg-[#E8F6F4] text-[#007E78]'
                            : 'text-[#7A8B99] hover:text-[#162A3B]'
                        }`}
                      >
                        <NavIcon className="h-4 w-4" aria-hidden="true" />
                        <span className="truncate">{t.screens[key].shortNav}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Synchronized Feature Callouts Column */}
          <div key={activeScreen} className="animate-step-swap space-y-6 lg:col-span-7">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F6F4] px-3.5 py-1 text-xs font-bold text-[#007E78]">
                <span>{currentTab.tag}</span>
              </span>
              <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#162A3B] sm:text-3xl">
                {currentTab.heading}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#526677]">
                {currentTab.summary}
              </p>
            </div>

            <ul className="space-y-3.5 border-t border-[#DCE5EC] pt-6">
              {currentTab.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 rounded-2xl border border-[#E7EEF3] bg-[#F5F8FA] p-4 text-sm font-medium text-[#162A3B]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#007E78]"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
