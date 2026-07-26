import { useLanguage } from "../context/LanguageContext";
import type { Language } from "../i18n/translations";

interface HeaderProps {
  onOpenGuide: () => void;
  onNewDocument: () => void;
  hasDocument: boolean;
}

const LANG_OPTIONS: { code: Language; short: string }[] = [
  { code: "ar", short: "AR" },
  { code: "fr", short: "FR" },
  { code: "en", short: "EN" },
];

export default function Header({ onOpenGuide, onNewDocument, hasDocument }: HeaderProps) {
  const { t, language, setLanguage } = useLanguage();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-slate-900 to-slate-700 text-white shadow-md shadow-slate-300">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
              <rect x="6" y="8" width="5" height="2.4" rx="1" fill="currentColor" />
              <rect x="13" y="8" width="5" height="2.4" rx="1" fill="currentColor" opacity="0.35" />
              <rect x="6" y="13" width="8" height="2.4" rx="1" fill="currentColor" opacity="0.35" />
              <rect x="6" y="17.5" width="12" height="1.6" rx="0.8" fill="currentColor" opacity="0.2" />
            </svg>
          </div>
          <div className="leading-tight">
            <p className="text-base font-bold text-slate-900 sm:text-lg">{t.appName}</p>
            <p className="hidden text-xs text-slate-500 sm:block">{t.appTagline}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {hasDocument && (
            <button
              onClick={onNewDocument}
              className="hidden items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 sm:flex"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
              </svg>
              {t.navNewDoc}
            </button>
          )}

          <button
            onClick={onOpenGuide}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="9" />
              <path d="M9.5 9a2.5 2.5 0 0 1 4.9.8c0 1.7-2.4 2-2.4 3.4" strokeLinecap="round" />
              <path d="M12 17.2v.1" strokeLinecap="round" />
            </svg>
            <span className="hidden sm:inline">{t.navGuide}</span>
          </button>

          <div className="flex overflow-hidden rounded-lg border border-slate-200">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                onClick={() => setLanguage(opt.code)}
                className={`px-2.5 py-2 text-xs font-semibold transition ${
                  language === opt.code
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-500 hover:bg-slate-50"
                }`}
              >
                {opt.short}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
