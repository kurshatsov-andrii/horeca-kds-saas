"use client";

import { Language } from "@/lib/i18n";

type LanguageSwitcherProps = {
  language: Language;
  onChange: (lang: Language) => void;
};

export function LanguageSwitcher({ language, onChange }: LanguageSwitcherProps) {
  return (
    <div className="inline-flex rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-1">
      <button
        type="button"
        onClick={() => onChange("uk")}
        className={[
          "rounded-md px-3 py-1.5 text-xs font-semibold uppercase transition-all duration-200",
          language === "uk" ? "bg-blue-500/30 text-blue-200" : "text-slate-300 hover:bg-white/10"
        ].join(" ")}
      >
        UA
      </button>
      <button
        type="button"
        onClick={() => onChange("en")}
        className={[
          "rounded-md px-3 py-1.5 text-xs font-semibold uppercase transition-all duration-200",
          language === "en" ? "bg-blue-500/30 text-blue-200" : "text-slate-300 hover:bg-white/10"
        ].join(" ")}
      >
        EN
      </button>
    </div>
  );
}
