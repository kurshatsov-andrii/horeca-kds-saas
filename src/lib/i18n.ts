export const translations = {
  uk: {
    dashboard: "Панель кухні",
    supabaseStatus: "Статус Supabase",
    connectionReady: "Підключення встановлено",
    ordersError: "Помилка замовлень",
    new: "Нові",
    prep: "Готуються",
    ready: "Готові",
    table: "Стіл",
    status: "Статус",
    noOrders: "Немає замовлень",
    unknownStatus: "Невідомий статус",
    notLoaded: "Не завантажено"
  },
  en: {
    dashboard: "Kitchen Dashboard",
    supabaseStatus: "Supabase status",
    connectionReady: "Connection ready",
    ordersError: "Orders error",
    new: "New",
    prep: "Prep",
    ready: "Ready",
    table: "Table",
    status: "Status",
    noOrders: "No orders",
    unknownStatus: "Unknown status",
    notLoaded: "Not loaded"
  }
} as const;

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.uk;

export const DEFAULT_LANGUAGE: Language = "uk";
export const LANGUAGE_STORAGE_KEY = "lang";

export function isLanguage(value: string): value is Language {
  return value === "uk" || value === "en";
}

export function detectInitialLanguage(): Language {
  if (typeof window === "undefined") {
    return DEFAULT_LANGUAGE;
  }

  const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  if (stored && isLanguage(stored)) {
    return stored;
  }

  const browserLang = navigator.language.toLowerCase();
  return browserLang.startsWith("en") ? "en" : DEFAULT_LANGUAGE;
}

export function getTranslation(lang: Language, key: TranslationKey): string {
  return translations[lang]?.[key] ?? translations[DEFAULT_LANGUAGE][key] ?? key;
}
