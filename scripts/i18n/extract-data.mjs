#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { hashUiText, normalizeUiText } from './lib.mjs';

const root = path.resolve(fileURLToPath(new URL('../..', import.meta.url)));
const dataDir = path.join(root, 'src', 'data');
const messagesDir = path.join(root, 'src', 'i18n', 'messages');
const sourceOutputPath = path.join(messagesDir, 'data-de.json');

const SKIP_FILES = new Set(['version.ts', 'sources.ts', 'contentGovernance.ts']);
const SKIP_PROPERTY_NAMES = new Set([
  'id',
  'toolId',
  'toolIds',
  'sourceIds',
  'relatedLibraryId',
  'relatedRecipeId',
  'relatedModuleId',
  'labId',
  'recipeIds',
  'quizQuestionIds',
  'promptPresetIds',
  'goalId',
  'audienceId',
  'formatId',
  'guards',
  'origin',
  'officialDocUrl',
  'freeTrainingUrl',
  'learnUrl',
  'url',
  'sourceDate',
  'reviewedDate',
  'lastReviewed',
  'availabilityCategory',
  'verified',
  'category',
]);

function looksTranslatable(text) {
  const trimmed = text.trim();
  if (trimmed.length < 3) return false;
  if (/^(https?:|\/|\.\/|#)/.test(trimmed)) return false;
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return false;
  if (/^[a-z0-9_-]+$/.test(trimmed)) return false;
  if (/^[A-Z0-9_-]+$/.test(trimmed)) return false;
  if (!/[A-Za-zÄÖÜäöüß]/.test(trimmed)) return false;
  // Require spaces, sentence punctuation, or German umlauts/uppercase start
  return /\s/.test(trimmed) || /[ÄÖÜäöüß]/.test(trimmed) || /^[A-Z]/.test(trimmed);
}

function getPropertyName(node) {
  let current = node.parent;
  while (current) {
    if (ts.isPropertyAssignment(current)) {
      return current.name.getText().replace(/['"]/g, '');
    }
    if (ts.isArrayLiteralExpression(current)) {
      current = current.parent;
      continue;
    }
    break;
  }
  return null;
}

const strings = new Map();
const files = fs
  .readdirSync(dataDir)
  .filter((name) => name.endsWith('.ts') && !SKIP_FILES.has(name))
  .map((name) => path.join(dataDir, name));

for (const file of files) {
  const sourceText = fs.readFileSync(file, 'utf8');
  const sourceFile = ts.createSourceFile(
    file,
    sourceText,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS
  );

  const visit = (node) => {
    if (
      (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) &&
      !(
        node.parent &&
        (ts.isImportDeclaration(node.parent) ||
          ts.isExportDeclaration(node.parent) ||
          (ts.isPropertyAssignment(node.parent) && node.parent.name === node) ||
          ts.isElementAccessExpression(node.parent))
      )
    ) {
      const propName = getPropertyName(node);
      if (propName && SKIP_PROPERTY_NAMES.has(propName)) {
        return;
      }
      const normalized = normalizeUiText(node.text);
      if (looksTranslatable(normalized)) {
        const hash = hashUiText(normalized);
        if (strings.has(hash) && strings.get(hash) !== normalized) {
          throw new Error(
            `Hash-Kollision in Datenmodulen für ${hash}: "${strings.get(hash)}" vs "${normalized}"`
          );
        }
        strings.set(hash, normalized);
      }
    }
    ts.forEachChild(node, visit);
  };

  visit(sourceFile);
}

const sorted = Object.fromEntries(
  Array.from(strings.entries()).sort(([left], [right]) =>
    left.localeCompare(right)
  )
);

fs.mkdirSync(messagesDir, { recursive: true });
fs.writeFileSync(sourceOutputPath, `${JSON.stringify(sorted, null, 2)}\n`, 'utf8');

for (const lang of ['en', 'fr']) {
  const targetPath = path.join(messagesDir, `data-${lang}.json`);
  if (!fs.existsSync(targetPath)) {
    fs.writeFileSync(targetPath, '{}\n', 'utf8');
  }
}

console.log(
  `i18n:extract-data OK – ${strings.size} eindeutige Fachinhalts-Texte aus ${files.length} Datenmodulen extrahiert.`
);
