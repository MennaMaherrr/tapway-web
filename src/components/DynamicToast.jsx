import { useEffect } from 'react';
import { Check, AlertCircle, Info, X } from 'lucide-react';

const VARIANT_STYLES = {
  success: {
    bg: 'bg-[#162A3B]',
    border: 'border-[#57DCC5]/40',
    badge: 'bg-[#57DCC5]/20 text-[#57DCC5]',
    Icon: Check,
  },
  error: {
    bg: 'bg-[#2B1419]',
    border: 'border-red-400/45',
    badge: 'bg-red-400/20 text-red-300',
    Icon: AlertCircle,
  },
  info: {
    bg: 'bg-[#0E3E47]',
    border: 'border-sky-300/40',
    badge: 'bg-sky-300/20 text-sky-200',
    Icon: Info,
  },
};

export function DynamicToast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(onClose, 3600);
    return () => window.clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const style = VARIANT_STYLES[toast.type] || VARIANT_STYLES.success;
  const Icon = style.Icon;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md animate-toast-drop"
    >
      <div
        className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-white shadow-2xl ${style.bg} ${style.border}`}
      >
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.badge}`}
        >
          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold leading-snug">{toast.title}</p>
          {toast.subtitle && (
            <p className="mt-0.5 truncate text-xs text-white/75">{toast.subtitle}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="rounded-lg p-1.5 text-white/60 transition hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
