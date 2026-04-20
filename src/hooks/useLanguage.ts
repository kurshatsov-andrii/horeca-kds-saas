"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_LANGUAGE,
  getTranslation,
  isLanguage,
  LANGUAGE_STORAGE_KEY,
  Language,
  TranslationKey
} from "@/lib/i18n";

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>(DEFAULT_LANGUAGE);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (!stored) {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, DEFAULT_LANGUAGE);
      }
    }
  }, []);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    }
  }, []);

  const t = useCallback(
    (key: TranslationKey) => getTranslation(language, key) ?? getTranslation(DEFAULT_LANGUAGE, key) ?? key,
    [language]
  );

  const switchLanguage = useCallback(
    (next: string) => {
      if (!isLanguage(next)) {
        return;
      }
      setLanguage(next);
    },
    [setLanguage]
  );

  return useMemo(
    () => ({
      language,
      setLanguage,
      switchLanguage,
      t
    }),
    [language, setLanguage, switchLanguage, t]
  );
}
