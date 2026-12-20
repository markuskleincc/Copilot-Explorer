#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  TARGET_LANGUAGES,
  chunkStrings,
  createMasker,
  hashText,
  parseStringArrayResponse,
} from './lib.mjs';

const root = path.resolve(fileURLToPath(new URL('../..', import.meta.url)));
const messagesDir = path.join(root, 'src', 'i18n', 'messages');
const sourcePath = path.join(messagesDir, 'data-de.json');
const cachePath = path.join(root, 'scripts', 'i18n', 'data-cache.json');
const glossaryPath = path.join(root, 'scripts', 'i18n', 'glossary.json');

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

function resolveProvider() {
  if (process.env.DEEPL_API_KEY) return 'deepl';
  if (process.env.I18N_API_KEY) return 'openai';
  return null;
}

async function translateOpenAi(texts, targetLanguage) {
  const apiKey = process.env.I18N_API_KEY;
  const baseUrl = (
    process.env.I18N_API_BASE_URL ?? 'https://api.openai.com/v1'
  ).replace(/\/+$/, '');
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
          content: `You translate texts for a German Microsoft 365 Copilot learning application into ${language.name}. Translate faithfully, keep the tone, formatting, and numbers. Protected tokens such as [[0]] must stay exactly as written. Return only a JSON array of strings with exactly one translation per input item, in the same order.`,
        },
        {
          role: 'user',
          content: JSON.stringify(texts),
        },
      ],
    }),
  });
  if (!response.ok) {
    throw new Error(
      `Übersetzungsdienst antwortet ${response.status}: ${await response.text()}`
    );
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
    throw new Error(`DeepL antwortet ${response.status}: ${await response.text()}`);
  }
  const payload = await response.json();
  if (!Array.isArray(payload?.translations)) {
    throw new Error('DeepL lieferte keine Übersetzungsliste zurück.');
  }
  return payload.translations.map((item) => item.text);
}

const provider = resolveProvider();
if (!provider) {
  console.log(
    'Kein Übersetzungsdienst konfiguriert (DEEPL_API_KEY oder I18N_API_KEY fehlt) – data-en/fr unverändert.'
  );
  process.exit(0);
}

const source = readJson(sourcePath, null);
if (!source) {
  throw new Error(
    'Quellkatalog src/i18n/messages/data-de.json fehlt. Bitte zuerst `npm run i18n:extract-data` ausführen.'
  );
}

const glossary = readJson(glossaryPath, []);
const masker = createMasker(glossary);
const cache = readJson(cachePath, {});
const translateBatch = provider === 'deepl' ? translateDeepL : translateOpenAi;

for (const lang of Object.keys(TARGET_LANGUAGES)) {
  const targetPath = path.join(messagesDir, `data-${lang}.json`);
  const existing = readJson(targetPath, {});
  const langCache = (cache[lang] = cache[lang] ?? {});
  const pending = [];

  for (const [key, text] of Object.entries(source)) {
    const hash = hashText(text);
    const hasTranslation =
      typeof existing[key] === 'string' && existing[key].trim().length > 0;
    if (!hasTranslation || langCache[key] !== hash) {
      pending.push({ key, text, hash });
    }
  }

  if (pending.length === 0) {
    console.log(`${lang.toUpperCase()} (data): bereits aktuell.`);
    continue;
  }

  console.log(
    `${lang.toUpperCase()} (data): übersetze ${pending.length} Einträge über ${provider}...`
  );

  const chunks = chunkStrings(
    pending.map((item) => item.text),
    35,
    12000
  );
  let cursor = 0;
  for (const chunk of chunks) {
    const maskedChunk = chunk.map((text) => masker.mask(text));
    const translatedChunk = await translateBatch(
      maskedChunk.map((item) => item.masked),
      lang
    );
    if (translatedChunk.length !== chunk.length) {
      throw new Error(
        `Antwortlänge passt nicht (${translatedChunk.length} statt ${chunk.length}).`
      );
    }
    for (let i = 0; i < chunk.length; i += 1) {
      const entry = pending[cursor + i];
      existing[entry.key] = masker.unmask(
        translatedChunk[i],
        maskedChunk[i].tokens
      );
      langCache[entry.key] = entry.hash;
    }
    cursor += chunk.length;
  }

  const sorted = Object.fromEntries(
    Object.keys(existing)
      .filter((key) => key in source)
      .sort()
      .map((key) => [key, existing[key]])
  );
  writeJson(targetPath, sorted);
  writeJson(cachePath, cache);
  console.log(`${lang.toUpperCase()} (data): gespeichert (${Object.keys(sorted).length} Einträge).`);
}
