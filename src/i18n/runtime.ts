import { TRANSLATIONS, type AppLanguage } from './translations';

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
  const translated = TRANSLATIONS[activeLanguage].ui?.[hashUiText(normalized)];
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
