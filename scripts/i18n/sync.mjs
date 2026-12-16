#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  TARGET_LANGUAGES,
  chunkStrings,
  createMasker,
  flattenCatalog,
  hashText,
  parseStringArrayResponse,
  unflattenCatalog,
} from './lib.mjs';

const root = path.resolve(fileURLToPath(new URL('../..', import.meta.url)));
const messagesDir = path.join(root, 'src', 'i18n', 'messages');
const cachePath = path.join(root, 'scripts', 'i18n', 'cache.json');
const overridesDir = path.join(root, 'scripts', 'i18n', 'overrides');
const glossaryPath = path.join(root, 'scripts', 'i18n', 'glossary.json');

const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
const initCache = args.includes('--init-cache');
const providerArgument = args.includes('--provider')
  ? args[args.indexOf('--provider') + 1]
  : null;

const languages = Object.keys(TARGET_LANGUAGES);

function readJson(file, fallback) {
  if (!fs.existsSync(file)) {
    return fallback;
  }
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}

const sourceCatalog = readJson(path.join(messagesDir, 'de.json'), null);
if (!sourceCatalog) {
  throw new Error('Deutscher Quellkatalog src/i18n/messages/de.json fehlt.');
}

const sourceFlat = flattenCatalog(sourceCatalog);
const sourceHashes = Object.fromEntries(
  Object.entries(sourceFlat).map(([key, value]) => [key, hashText(value)])
);
const glossary = readJson(glossaryPath, []);
const cache = readJson(cachePath, {});
const targetFlat = {};
const overrides = {};

for (const language of languages) {
  targetFlat[language] = flattenCatalog(
    readJson(path.join(messagesDir, `${language}.json`), {})
  );
  overrides[language] = readJson(
    path.join(overridesDir, `${language}.json`),
    {}
  );
}

if (initCache) {
  for (const language of languages) {
    cache[language] = cache[language] ?? {};
    for (const key of Object.keys(sourceFlat)) {
      if (
        typeof targetFlat[language][key] === 'string' &&
        targetFlat[language][key].trim().length > 0
      ) {
        cache[language][key] = sourceHashes[key];
      }
    }
  }
  writeJson(cachePath, cache);
  console.log('Cache aus vorhandenen Übersetzungen initialisiert.');
  process.exit(0);
}

function extractPlaceholders(text) {
  return Array.from(new Set(text.match(/\{[^{}\s]+\}/g) ?? [])).sort();
}

function placeholderIssues(language) {
  const issues = [];
  for (const [key, sourceText] of Object.entries(sourceFlat)) {
    const targetText = targetFlat[language][key];
    if (typeof targetText !== 'string' || targetText.trim().length === 0) {
      continue;
    }
    const sourceTokens = extractPlaceholders(sourceText);
    const targetTokens = extractPlaceholders(targetText);
    if (sourceTokens.join('|') !== targetTokens.join('|')) {
      issues.push({ key, sourceTokens, targetTokens });
    }
  }
  return issues;
}

const missing = {};
const issues = {};

for (const language of languages) {
  missing[language] = [];
  issues[language] = placeholderIssues(language);
  for (const [key, sourceText] of Object.entries(sourceFlat)) {
    const override = overrides[language][key];
    if (typeof override === 'string' && override.trim().length > 0) {
      targetFlat[language][key] = override;
      continue;
    }

    const current = targetFlat[language][key];
    const currentHash = cache[language]?.[key];
    const isFresh =
      typeof current === 'string' &&
      current.trim().length > 0 &&
      currentHash === sourceHashes[key];
    if (!isFresh) {
      missing[language].push({ key, text: sourceText });
    }
  }
}

if (checkOnly) {
  let failed = false;
  for (const language of languages) {
    if (missing[language].length > 0) {
      failed = true;
      console.error(
        `${language.toUpperCase()}: ${missing[language].length} fehlende oder veraltete Übersetzung(en).`
      );
      console.error(
        missing[language]
          .slice(0, 10)
          .map((item) => `  - ${item.key}: ${item.text}`)
          .join('\n')
      );
    }
    if (issues[language].length > 0) {
      failed = true;
      console.error(
        `${language.toUpperCase()}: ${issues[language].length} Platzhalter-Abweichung(en).`
      );
      console.error(
        issues[language]
          .slice(0, 10)
          .map((item) => `  - ${item.key}`)
          .join('\n')
      );
    }
  }
  if (failed) {
    console.error(
      'i18n:check fehlgeschlagen. Mit `npm run i18n:sync` (Provider konfiguriert) oder manuell im Override nachziehen.'
    );
    process.exit(1);
  }
  const total = Object.keys(sourceFlat).length;
  console.log(
    `i18n:check OK – ${total} Schlüssel in de/en/fr vollständig und konsistent.`
  );
  process.exit(0);
}

function resolveProvider() {
  if (providerArgument) {
    if (!['deepl', 'openai'].includes(providerArgument)) {
      throw new Error('Unbekannter Provider. Erlaubt: deepl, openai.');
    }
    return providerArgument;
  }
  if (process.env.DEEPL_API_KEY) {
    return 'deepl';
  }
  if (process.env.I18N_API_KEY) {
    return 'openai';
  }
  return null;
}

async function translateOpenAi(texts, targetLanguage) {
  const apiKey = process.env.I18N_API_KEY;
  if (!apiKey) {
    throw new Error('I18N_API_KEY fehlt.');
  }
  const baseUrl = (process.env.I18N_API_BASE_URL ?? 'https://api.openai.com/v1').replace(
    /\/+$/,
    ''
  );
  const model = process.env.I18N_MODEL ?? 'gpt-4o-mini';
  const language = TARGET_LANGUAGES[targetLanguage];

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      temperature: 0,
      messages: [
        {
          role: 'system',
          content: `You translate texts for a German Microsoft 365 Copilot learning application into ${language.name}. Translate faithfully, keep the tone, formatting, line breaks, bullet points and numbers. Protected tokens such as [[0]] must stay exactly as written. Return only a JSON array of strings with exactly one translation per input item, in the same order.`,
        },
        {
          role: 'user',
          content: JSON.stringify(texts),
        },
      ],
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Übersetzungsdienst antwortet ${response.status}: ${body}`);
  }
  const payload = await response.json();
  const content = payload?.choices?.[0]?.message?.content;
  if (typeof content !== 'string') {
    throw new Error('Übersetzungsdienst lieferte keinen Text zurück.');
  }
  return parseStringArrayResponse(content);
}

async function translateDeepL(texts, targetLanguage) {
  const apiKey = process.env.DEEPL_API_KEY;
  if (!apiKey) {
    throw new Error('DEEPL_API_KEY fehlt.');
  }
  const endpoint = apiKey.endsWith(':fx')
    ? 'https://api-free.deepl.com/v2/translate'
    : 'https://api.deepl.com/v2/translate';
  const body = new URLSearchParams();
  body.set('source_lang', 'DE');
  body.set('target_lang', TARGET_LANGUAGES[targetLanguage].deepl);
  body.set('preserve_formatting', '1');
  for (const text of texts) {
    body.append('text', text);
  }
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `DeepL-Auth-Key ${apiKey}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body,
  });
  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`DeepL antwortet ${response.status}: ${errorBody}`);
  }
  const payload = await response.json();
  if (!Array.isArray(payload?.translations)) {
    throw new Error('DeepL lieferte keine Übersetzungsliste zurück.');
  }
  return payload.translations.map((entry) => entry.text);
}

async function translateBatch(provider, texts, targetLanguage) {
  const translator = provider === 'deepl' ? translateDeepL : translateOpenAi;
  return translator(texts, targetLanguage);
}

const provider = resolveProvider();
let anyWork = false;
for (const language of languages) {
  if (missing[language].length > 0) {
    anyWork = true;
  }
}

if (anyWork && !provider) {
  console.error(
    'Es fehlen Übersetzungen, aber kein Übersetzungsdienst ist konfiguriert.'
  );
  console.error(
    'Setze DEEPL_API_KEY oder I18N_API_KEY (+ optional I18N_API_BASE_URL, I18N_MODEL) und starte erneut.'
  );
  process.exit(1);
}

for (const language of languages) {
  if (missing[language].length === 0) {
    continue;
  }
  const masker = createMasker(glossary);
  const batches = chunkStrings(missing[language].map((item) => item.text));
  let offset = 0;
  const translatedByKey = new Map();

  for (const batchTexts of batches) {
    const batchItems = missing[language].slice(offset, offset + batchTexts.length);
    offset += batchTexts.length;
    const masked = batchTexts.map((text) => masker.mask(text));
    const result = await translateBatch(
      provider,
      masked.map((entry) => entry.masked),
      language
    );
    if (result.length !== batchTexts.length) {
      throw new Error(
        `Übersetzungsdienst lieferte ${result.length} statt ${batchTexts.length} Einträge.`
      );
    }
    result.forEach((translated, index) => {
      const restored = masker.restore(translated, masked[index].tokens);
      translatedByKey.set(batchItems[index].key, restored);
    });
  }

  for (const item of missing[language]) {
    const translated = translatedByKey.get(item.key);
    if (typeof translated !== 'string' || translated.trim().length === 0) {
      throw new Error(`Keine Übersetzung für ${item.key}`);
    }
    targetFlat[language][item.key] = translated;
    cache[language] = cache[language] ?? {};
    cache[language][item.key] = sourceHashes[item.key];
  }
  console.log(
    `${language.toUpperCase()}: ${missing[language].length} Einträge automatisch übersetzt.`
  );
}

for (const language of languages) {
  const nextFlat = {};
  for (const key of Object.keys(sourceFlat)) {
    const override = overrides[language][key];
    const value =
      typeof override === 'string' && override.trim().length > 0
        ? override
        : targetFlat[language][key];
    if (typeof value === 'string' && value.trim().length > 0) {
      nextFlat[key] = value;
    }
  }
  writeJson(
    path.join(messagesDir, `${language}.json`),
    unflattenCatalog(nextFlat)
  );

  const cacheKeys = Object.keys(cache[language] ?? {});
  for (const key of cacheKeys) {
    if (!(key in sourceFlat)) {
      delete cache[language][key];
    }
  }
}
writeJson(cachePath, cache);
console.log('i18n:sync abgeschlossen.');
