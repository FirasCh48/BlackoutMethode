import { forwardRef } from "react";
import type { Token } from "../utils/textProcessor";
import { useLanguage } from "../context/LanguageContext";

interface BlackoutTextProps {
  tokens: Token[];
  redacted: Set<number>;
  revealed: Set<number>;
  onToggleReveal: (index: number) => void;
}

const BlackoutText = forwardRef<HTMLDivElement, BlackoutTextProps>(
  ({ tokens, redacted, revealed, onToggleReveal }, ref) => {
    const { t } = useLanguage();

    return (
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div
          ref={ref}
          className="max-h-[60vh] overflow-y-auto whitespace-pre-wrap break-words p-6 text-[1.05rem] leading-8 text-slate-800 sm:p-8 print:max-h-none print:overflow-visible"
        >
          {tokens.map((token) => {
            if (!token.isWord) {
              return <span key={token.index}>{token.value}</span>;
            }

            const isHidden = redacted.has(token.index) && !revealed.has(token.index);
            const isRevealedAnswer = redacted.has(token.index) && revealed.has(token.index);

            if (isHidden) {
              return (
                <span
                  key={token.index}
                  onClick={() => onToggleReveal(token.index)}
                  title={t.clickHint}
                  className="mx-0.5 inline-block cursor-pointer select-none rounded bg-slate-900 px-1 align-baseline text-slate-900 transition hover:bg-indigo-600"
                  style={{ userSelect: "none" }}
                >
                  {token.value.replace(/./gu, "\u00A0")}
                </span>
              );
            }

            return (
              <span
                key={token.index}
                onClick={() => isRevealedAnswer && onToggleReveal(token.index)}
                className={
                  isRevealedAnswer
                    ? "cursor-pointer rounded bg-amber-100 px-0.5 text-amber-900 ring-1 ring-amber-300"
                    : ""
                }
              >
                {token.value}
              </span>
            );
          })}
        </div>
      </div>
    );
  },
);

BlackoutText.displayName = "BlackoutText";

export default BlackoutText;
