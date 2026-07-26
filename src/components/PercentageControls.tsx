import { useLanguage } from "../context/LanguageContext";

interface PercentageControlsProps {
  percent: number;
  onChange: (percent: number) => void;
  hiddenCount: number;
  totalCount: number;
}

const LEVELS = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

export default function PercentageControls({
  percent,
  onChange,
  hiddenCount,
  totalCount,
}: PercentageControlsProps) {
  const { t } = useLanguage();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-800">{t.levelTitle}</h3>
          <p className="text-xs text-slate-500">{t.levelDesc}</p>
        </div>
        <div className="text-xs font-medium text-slate-500">
          <span className="font-bold text-indigo-600">{hiddenCount}</span> {t.wordsHidden} ·{" "}
          <span className="font-bold text-slate-700">{totalCount}</span> {t.wordsTotal}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-11">
        {LEVELS.map((level) => (
          <button
            key={level}
            onClick={() => onChange(level)}
            className={`relative rounded-lg border px-2 py-2.5 text-sm font-bold transition ${
              percent === level
                ? "border-slate-900 bg-slate-900 text-white shadow-md"
                : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-400 hover:bg-white"
            }`}
          >
            {level}%
          </button>
        ))}
      </div>

      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-slate-900 transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
