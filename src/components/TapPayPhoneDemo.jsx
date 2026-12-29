import { useState } from 'react';
import { Bus, Check, CreditCard, Loader2, MapPin, Plus, QrCode, Wifi } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { TRANSLATIONS } from '../data/translations';
import { GOVERNORATE_LIST, GOVERNORATE_NETWORKS } from '../data/portSaidTransit';

function MiniQrSvg({ code }) {
  const seed = code.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const cells = [];
  for (let r = 0; r < 9; r += 1) {
    for (let c = 0; c < 9; c += 1) {
      const inFinder =
        (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
      const isFinderBorder =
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
      const filled = inFinder
        ? isFinderBorder
        : (r * 13 + c * 7 + seed) % 3 === 0 || (r + c + seed) % 5 === 0;
      if (filled) {
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={10 + c * 11}
            y={10 + r * 11}
            width="9"
            height="9"
            rx="1.5"
            fill="#162A3B"
          />
        );
      }
    }
  }
  return (
    <svg
      viewBox="0 0 118 118"
      className="h-32 w-32"
      role="img"
      aria-label={`QR code for ticket ${code}`}
    >
      <rect width="118" height="118" rx="14" fill="#FFFFFF" />
      {cells}
    </svg>
  );
}

export function TapPayPhoneDemo({
  selectedGovId,
  onSelectGov,
  selectedRouteId,
  onSelectRoute,
  onNotify,
  onTelemetryChange,
  pulsePayButton = false,
}) {
  const { lang, isArabic } = useLanguage();
  const t = TRANSLATIONS[lang].phone;

  const [balance, setBalance] = useState(145.0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [viewMode, setViewMode] = useState('wallet'); // 'wallet' | 'pass'
  const [receipt, setReceipt] = useState(null);
  const [activeTicket, setActiveTicket] = useState(null);

  const activeGov =
    GOVERNORATE_NETWORKS[selectedGovId] || GOVERNORATE_NETWORKS.port_said;
  const demoRoutes = activeGov.routes.slice(0, 4);
  const selectedRoute =
    activeGov.routes.find((r) => r.id === selectedRouteId) || demoRoutes[0];

  const formatMoney = (value) =>
    isArabic
      ? `${value.toFixed(2)} ${t.currency}`
      : `${t.currency} ${value.toFixed(2)}`;

  const handleTopUp = () => {
    const nextBalance = +(balance + 100).toFixed(2);
    setBalance(nextBalance);
    onTelemetryChange?.({
      nfcState: 'topup',
      lastDelta: '+100.00',
      balance: nextBalance,
      ticketCode: activeTicket?.code || null,
    });
    onNotify({
      type: 'success',
      title: t.toppedUpTitle,
      subtitle: t.toppedUpSub,
    });
  };

  const handlePay = () => {
    if (isProcessing) return;
    if (balance < selectedRoute.fareEgp) {
      onNotify({
        type: 'error',
        title: t.insufficientTitle,
        subtitle: t.insufficientSub,
      });
      return;
    }

    setIsProcessing(true);
    onTelemetryChange?.({
      nfcState: 'processing',
      lastDelta: null,
      balance,
      ticketCode: activeTicket?.code || null,
    });

    window.setTimeout(() => {
      const nextBalance = +(balance - selectedRoute.fareEgp).toFixed(2);
      const ticketNumber = `TW-${Math.floor(100000 + Math.random() * 900000)}`;
      const issued = {
        code: ticketNumber,
        route: selectedRoute,
        balanceAfter: nextBalance,
        time: new Date().toLocaleTimeString(isArabic ? 'ar-EG' : 'en-US', {
          hour: 'numeric',
          minute: '2-digit',
        }),
      };

      setBalance(nextBalance);
      setActiveTicket(issued);
      setReceipt(issued);
      setIsProcessing(false);
      onTelemetryChange?.({
        nfcState: 'issued',
        lastDelta: `-${selectedRoute.fareEgp.toFixed(2)}`,
        balance: nextBalance,
        ticketCode: ticketNumber,
      });
    }, 420);
  };

  return (
    <div id="simulator" className="relative mx-auto w-full max-w-[356px]">
      {/* Subtle luminous halo ring behind phone frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-[44px] opacity-80 blur-xl"
        style={{
          background:
            'radial-gradient(60% 60% at 50% 45%, rgba(87, 220, 197, 0.28) 0%, rgba(0, 126, 120, 0.08) 60%, transparent 100%)',
        }}
      />

      <div className="relative overflow-hidden rounded-[36px] border-[6px] border-[#1E3A50] bg-[#F5F8FA] shadow-[0_30px_70px_-14px_rgba(0,0,0,0.65),0_0_0_1px_rgba(87,220,197,0.28)]">
        {/* Status bar */}
        <div className="flex items-center justify-between px-5 pt-3 pb-2 text-xs font-semibold text-[#162A3B]">
          <span className="tabular-nums">9:41</span>
          <span className="h-4 w-20 rounded-full bg-[#162A3B]" aria-hidden="true" />
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
            100%
          </span>
        </div>

        {/* Main Screen Area */}
        <div className="min-h-[505px] px-4 pt-2 pb-5">
          {viewMode === 'pass' && activeTicket ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#162A3B]">
                  {t.boardingPassTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => setViewMode('wallet')}
                  className="text-xs font-bold text-[#007E78] hover:underline cursor-pointer"
                >
                  {t.backToWallet}
                </button>
              </div>

              <div className="overflow-hidden rounded-3xl border border-[#DCE5EC] bg-white shadow-sm">
                <div className="tapway-card-gradient p-4 text-white">
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-lg bg-white/15 px-2.5 py-1 font-bold text-[#57DCC5]">
                      {activeTicket.route.code}
                    </span>
                    <span className="rounded-full bg-[#57DCC5]/20 px-2.5 py-0.5 font-semibold text-[#57DCC5]">
                      {t.statusCompleted}
                    </span>
                  </div>
                  <p className="mt-3 text-base font-bold">
                    {isArabic
                      ? activeTicket.route.nameAr
                      : activeTicket.route.nameEn}
                  </p>
                  <p className="mt-1 text-xs text-white/75 tabular-nums">
                    {formatMoney(activeTicket.route.fareEgp)} • {activeTicket.time}
                  </p>
                </div>

                <div className="relative flex items-center py-3">
                  <span className="ticket-notch-left" aria-hidden="true" />
                  <div className="mx-4 w-full border-t border-dashed border-[#CBD7E1]" />
                  <span className="ticket-notch-right" aria-hidden="true" />
                </div>

                <div className="flex flex-col items-center px-5 pb-5 text-center">
                  <p className="text-xs text-[#526677]">{t.boardingSubtitle}</p>
                  <div className="mt-3 rounded-2xl border-2 border-[#007E78]/25 bg-[#F5F8FA] p-2.5">
                    <MiniQrSvg code={activeTicket.code} />
                  </div>
                  <p
                    dir="ltr"
                    className="mt-3 rounded-lg bg-[#E8F6F4] px-3 py-1 font-mono text-sm font-bold text-[#007E78] tabular-nums"
                  >
                    {activeTicket.code}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#162A3B]">
                  {t.walletTitle}
                </h2>
                {activeTicket && (
                  <button
                    type="button"
                    onClick={() => setViewMode('pass')}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#E8F6F4] px-2.5 py-1 text-xs font-bold text-[#007E78] transition hover:bg-[#D5EFEA] cursor-pointer"
                  >
                    <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{activeTicket.code}</span>
                  </button>
                )}
              </div>

              {/* Balance Card */}
              <div className="tapway-card-gradient rounded-2xl p-4 text-white shadow-md">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-white/75">{t.balanceLabel}</p>
                    <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums">
                      {formatMoney(balance)}
                    </p>
                  </div>
                  <CreditCard className="h-5 w-5 text-[#57DCC5]" aria-hidden="true" />
                </div>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handleTopUp}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#57DCC5] px-3 py-2 text-xs font-bold text-[#162A3B] transition hover:bg-[#70E5D1] active:scale-[0.97] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.topUpBtn.replace('+ ', '')}</span>
                  </button>
                  <span dir="ltr" className="text-xs font-semibold text-white/70">
                    VISA •• 4242
                  </span>
                </div>
              </div>

              {/* Interactive Route Selector with Governorate switcher */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#526677]">
                    {t.selectLine}
                  </p>
                  <label className="inline-flex items-center gap-1 rounded-lg border border-[#DCE5EC] bg-white px-2 py-1 text-[11px] font-bold text-[#162A3B]">
                    <MapPin className="h-3 w-3 text-[#007E78]" aria-hidden="true" />
                    <select
                      aria-label={
                        isArabic
                          ? 'تغيير المحافظة في المحاكي'
                          : 'Change governorate in simulator'
                      }
                      value={activeGov.id}
                      onChange={(e) => onSelectGov(e.target.value)}
                      className="bg-transparent font-bold text-[#162A3B] outline-none cursor-pointer"
                    >
                      {GOVERNORATE_LIST.map((gov) => (
                        <option key={gov.id} value={gov.id}>
                          {isArabic ? gov.nameAr : gov.nameEn}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="space-y-2">
                  {demoRoutes.map((route) => {
                    const active = route.id === selectedRoute.id;
                    return (
                      <button
                        key={route.id}
                        type="button"
                        onClick={() => onSelectRoute(route.id)}
                        className={`flex w-full items-center justify-between rounded-2xl border p-3 text-start transition active:scale-[0.99] cursor-pointer ${
                          active
                            ? 'border-[#007E78] bg-[#E8F6F4]/85 shadow-[0_0_0_1px_rgba(0,126,120,0.2)]'
                            : 'border-[#DCE5EC] bg-white hover:border-[#007E78]/45'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white"
                            style={{ backgroundColor: route.color }}
                          >
                            <Bus className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-[#162A3B]">
                              {isArabic ? route.nameAr : route.nameEn}
                            </p>
                            <p className="text-[11px] text-[#526677] tabular-nums">
                              {route.code} • {route.minutes} {t.minutes}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 text-xs font-bold text-[#007E78] tabular-nums">
                          {formatMoney(route.fareEgp)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tap & Pay CTA */}
              <button
                type="button"
                disabled={isProcessing}
                onClick={handlePay}
                className={`flex w-full items-center justify-center gap-2 rounded-2xl bg-[#007E78] px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#0A575B] active:scale-[0.98] disabled:opacity-70 cursor-pointer ${
                  pulsePayButton ? 'animate-pay-highlight' : ''
                }`}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{t.paying}</span>
                  </>
                ) : (
                  <span>
                    {t.payNow} • {formatMoney(selectedRoute.fareEgp)}
                  </span>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Celebration Receipt Sheet Overlay */}
        {receipt && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.receiptTitle}
            className="absolute inset-0 z-20 flex items-end bg-[#162A3B]/55 backdrop-blur-[2px]"
            onClick={() => setReceipt(null)}
          >
            <div
              className="animate-receipt-rise w-full rounded-t-[28px] bg-white p-5 text-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#DCE5EC]" />
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#57DCC5]/45 bg-[#E8F6F4] text-[#007E78]">
                <Check className="h-7 w-7 stroke-[2.6]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-base font-bold text-[#162A3B]">
                {t.receiptTitle}
              </h3>
              <p className="mt-1 text-2xl font-bold text-[#007E78] tabular-nums">
                {formatMoney(receipt.route.fareEgp)}
              </p>

              <div className="mt-4 space-y-2 rounded-2xl border border-[#DCE5EC] bg-[#F5F8FA] p-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#526677]">{t.ticketCode}</span>
                  <span dir="ltr" className="font-mono font-bold text-[#162A3B]">
                    {receipt.code}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-[#DCE5EC] pt-2">
                  <span className="text-[#526677]">{t.remaining}</span>
                  <span className="font-bold text-[#162A3B] tabular-nums">
                    {formatMoney(receipt.balanceAfter)}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="flex-1 rounded-xl border border-[#DCE5EC] py-2.5 text-xs font-bold text-[#162A3B] transition hover:bg-[#F5F8FA] cursor-pointer"
                >
                  {t.close}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setReceipt(null);
                    setViewMode('pass');
                  }}
                  className="flex-[1.6] rounded-xl bg-[#007E78] py-2.5 text-xs font-bold text-white transition hover:bg-[#0A575B] cursor-pointer"
                >
                  {t.viewPass}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
