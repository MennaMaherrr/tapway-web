import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useInView } from '../hooks/useInView';
import { TRANSLATIONS } from '../data/translations';
import { EGYPT_GOVERNORATES } from '../data/portSaidTransit';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EarlyAccessSection({ onNotify }) {
  const { lang, isArabic } = useLanguage();
  const t = TRANSLATIONS[lang].earlyAccess;
  const [sectionRef, isVisible] = useInView();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [governorate, setGovernorate] = useState('port_said');

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'

  const highlights = isArabic
    ? [
        { icon: Smartphone, text: 'نسخة تطبيق TapWay كاملة لنظام Android وWeb' },
        { icon: Sparkles, text: 'تغطية GPS حية لـ 13 خط في بورسعيد + محافظات مصر' },
        { icon: ShieldCheck, text: 'توثيق معماري واختبارات جاهزة للمراجعة التقنية' },
      ]
    : [
        { icon: Smartphone, text: 'Full TapWay Flutter preview build for Android & Web' },
        { icon: Sparkles, text: '13 live Port Said GPS routes + Egypt governorates' },
        { icon: ShieldCheck, text: 'Clean architecture & automated tests ready for review' },
      ];

  const validate = () => {
    const nextErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = t.errName;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = t.errEmail;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    window.setTimeout(() => {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setStatus('error');
        onNotify({
          type: 'error',
          title: t.errNetwork,
        });
        return;
      }

      setStatus('success');
      onNotify({
        type: 'success',
        title: t.successTitle,
        subtitle: email.trim(),
      });
    }, 650);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setErrors({});
    setStatus('idle');
  };

  return (
    <section
      id="early-access"
      ref={sectionRef}
      className="bg-white py-18 sm:py-24"
    >
      <div
        className={`section-reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'section-reveal-visible' : 'section-reveal-hidden'
        }`}
      >
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#DCE5EC] shadow-[0_20px_50px_-24px_rgba(22,42,59,0.22)] lg:grid-cols-12">
          {/* Dark Harbour Info Column */}
          <div className="tapway-brand-gradient flex flex-col justify-between p-7 text-white sm:p-10 lg:col-span-5">
            <div>
              <h2 className="text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
                {t.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                {t.lead}
              </p>
            </div>

            <ul className="mt-8 space-y-3.5 border-t border-white/12 pt-6">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.text}
                    className="flex items-start gap-3 text-sm font-medium text-white/85"
                  >
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#57DCC5]/18 text-[#57DCC5]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{item.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Interactive Form Column */}
          <div className="bg-[#F5F8FA] p-7 sm:p-10 lg:col-span-7">
            {status === 'success' ? (
              <div
                role="status"
                className="animate-step-swap flex h-full flex-col items-center justify-center rounded-2xl border border-[#57DCC5]/60 bg-white p-8 text-center"
              >
                <CheckCircle2
                  className="h-12 w-12 text-[#007E78]"
                  aria-hidden="true"
                />
                <h3 className="mt-3 text-lg font-bold text-[#162A3B]">
                  {t.successTitle}
                </h3>
                <p className="mt-1.5 max-w-sm text-sm text-[#526677]">
                  {t.successBody}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 rounded-xl border border-[#DCE5EC] bg-[#F5F8FA] px-5 py-2.5 text-sm font-bold text-[#162A3B] transition hover:border-[#007E78] cursor-pointer"
                >
                  {t.resetBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {status === 'error' && (
                  <div
                    role="alert"
                    className="animate-step-swap flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-800"
                  >
                    <span className="flex items-center gap-2 font-medium">
                      <AlertTriangle
                        className="h-4.5 w-4.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{t.errNetwork}</span>
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-red-700 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.retryBtn}</span>
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="early-name"
                      className="mb-1.5 block text-sm font-bold text-[#162A3B]"
                    >
                      {t.nameLabel}
                    </label>
                    <input
                      id="early-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name)
                          setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      placeholder={t.namePlaceholder}
                      className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#162A3B] placeholder:text-[#8A9AA8] transition focus:border-[#007E78] focus:shadow-[0_0_0_4px_rgba(0,126,120,0.08)] ${
                        errors.name ? 'border-red-500' : 'border-[#DCE5EC]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-semibold text-red-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="early-email"
                      className="mb-1.5 block text-sm font-bold text-[#162A3B]"
                    >
                      {t.emailLabel}
                    </label>
                    <input
                      id="early-email"
                      name="email"
                      type="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email)
                          setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      placeholder={t.emailPlaceholder}
                      className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#162A3B] placeholder:text-[#8A9AA8] transition focus:border-[#007E78] focus:shadow-[0_0_0_4px_rgba(0,126,120,0.08)] ${
                        errors.email ? 'border-red-500' : 'border-[#DCE5EC]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-semibold text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="early-gov"
                    className="mb-1.5 block text-sm font-bold text-[#162A3B]"
                  >
                    {t.govLabel}
                  </label>
                  <select
                    id="early-gov"
                    name="governorate"
                    value={governorate}
                    onChange={(e) => setGovernorate(e.target.value)}
                    className="w-full rounded-xl border border-[#DCE5EC] bg-white px-4 py-3 text-sm font-medium text-[#162A3B] transition focus:border-[#007E78]"
                  >
                    {EGYPT_GOVERNORATES.map((gov) => (
                      <option key={gov.id} value={gov.id}>
                        {isArabic ? gov.ar : gov.en}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="max-w-xs text-xs leading-relaxed text-[#526677]">
                    {t.privacyNote}
                  </p>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="tapway-luminous-cta inline-flex min-w-[184px] items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white disabled:opacity-70 cursor-pointer"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>{t.submittingBtn}</span>
                      </>
                    ) : (
                      <span>{t.submitBtn}</span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
