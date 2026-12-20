import { TRANSLATIONS, type AppLanguage } from './translations';
import dataEn from './messages/data-en.json';
import dataFr from './messages/data-fr.json';

const DATA_TRANSLATIONS: Record<AppLanguage, Record<string, string>> = {
  de: {},
  en: dataEn as Record<string, string>,
  fr: dataFr as Record<string, string>,
};

let activeLanguage: AppLanguage = 'de';

export function setRuntimeLanguage(language: AppLanguage): void {
  activeLanguage = language;
}

export function getRuntimeLanguage(): AppLanguage {
  return activeLanguage;
}

export function normalizeUiText(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

export function hashUiText(text: string): string {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

/**
 * Übersetzt einen UI-Quelltext anhand seines stabilen Hashes.
 * Fehlt eine Übersetzung, wird der deutsche Quelltext zurückgegeben.
 */
export function translateUiText(text: string): string {
  if (activeLanguage === 'de') {
    return text;
  }
  const normalized = normalizeUiText(text);
  if (!normalized) {
    return text;
  }
  const hash = hashUiText(normalized);
  const translated =
    TRANSLATIONS[activeLanguage].ui?.[hash] ??
    DATA_TRANSLATIONS[activeLanguage]?.[hash];
  if (!translated) {
    return text;
  }
  const leading = text.match(/^\s*/)?.[0] ?? '';
  const trailing = text.match(/\s*$/)?.[0] ?? '';
  if (!leading && !trailing) {
    return translated;
  }
  return `${leading}${translated}${trailing}`;
}
