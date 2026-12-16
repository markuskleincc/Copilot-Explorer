import { createHash } from 'node:crypto';

export function flattenCatalog(value, prefix = '', result = {}) {
  if (typeof value === 'string') {
    if (prefix) result[prefix] = value;
    return result;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      flattenCatalog(item, prefix ? `${prefix}.${index}` : String(index), result);
    });
    return result;
  }
  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      flattenCatalog(child, prefix ? `${prefix}.${key}` : key, result);
    }
  }
  return result;
}

export function unflattenCatalog(flat) {
  const root = {};
  for (const [key, value] of Object.entries(flat)) {
    const parts = key.split('.');
    let node = root;
    for (let index = 0; index < parts.length; index += 1) {
      const part = parts[index];
      const isLast = index === parts.length - 1;
      if (isLast) {
        node[part] = value;
      } else {
        const nextIsIndex = /^\d+$/.test(parts[index + 1]);
        if (!node[part] || typeof node[part] !== 'object') {
          node[part] = nextIsIndex ? [] : {};
        }
        node = node[part];
      }
    }
  }
  return root;
}

export function hashText(text) {
  return createHash('sha256').update(text, 'utf8').digest('hex').slice(0, 24);
}

export function normalizeUiText(text) {
  return text.replace(/\s+/g, ' ').trim();
}

export function hashUiText(text) {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Schützt Glossarbegriffe, URLs und Platzhalter vor der Übersetzung.
 * Die Platzhalter müssen von jedem Provider unverändert zurückkommen.
 */
export function createMasker(glossaryTerms = []) {
  const terms = Array.from(
    new Set(
      glossaryTerms.filter(
        (term) => typeof term === 'string' && term.trim().length > 0
      )
    )
  ).sort((a, b) => b.length - a.length);

  return {
    mask(text) {
      const tokens = [];
      let masked = text;
      const replaceWithToken = (match) => {
        const token = `[[${tokens.length}]]`;
        tokens.push(match);
        return token;
      };

      masked = masked.replace(/https?:\/\/[^\s)]+/g, replaceWithToken);
      masked = masked.replace(/\{[^{}\s]+\}/g, replaceWithToken);
      for (const term of terms) {
        masked = masked.replace(new RegExp(escapeRegExp(term), 'g'), replaceWithToken);
      }
      return { masked, tokens };
    },

    restore(text, tokens) {
      let restored = text;
      const missing = [];
      tokens.forEach((original, index) => {
        const token = `[[${index}]]`;
        if (!restored.includes(token)) {
          missing.push(token);
        }
        restored = restored.split(token).join(original);
      });
      if (missing.length > 0) {
        throw new Error(`Platzhalter verloren: ${missing.join(', ')}`);
      }
      return restored;
    },
  };
}

export function chunkStrings(strings, maxChars = 3500, maxItems = 25) {
  const batches = [];
  let current = [];
  let currentChars = 0;

  for (const text of strings) {
    const wouldOverflow =
      current.length > 0 &&
      (current.length >= maxItems || currentChars + text.length > maxChars);
    if (wouldOverflow) {
      batches.push(current);
      current = [];
      currentChars = 0;
    }
    current.push(text);
    currentChars += text.length;
  }
  if (current.length > 0) {
    batches.push(current);
  }
  return batches;
}

export function parseStringArrayResponse(content) {
  const cleaned = String(content)
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '');
  const start = cleaned.indexOf('[');
  const end = cleaned.lastIndexOf(']');
  if (start < 0 || end < start) {
    throw new Error('Antwort enthält kein JSON-Array.');
  }
  const parsed = JSON.parse(cleaned.slice(start, end + 1));
  if (!Array.isArray(parsed) || !parsed.every((item) => typeof item === 'string')) {
    throw new Error('Antwort ist kein Array aus Strings.');
  }
  return parsed;
}

export const TARGET_LANGUAGES = {
  en: { name: 'Englisch', deepl: 'EN' },
  fr: { name: 'Französisch', deepl: 'FR' },
};
