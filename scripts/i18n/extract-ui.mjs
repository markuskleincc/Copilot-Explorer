#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { hashUiText, normalizeUiText } from './lib.mjs';

const root = path.resolve(fileURLToPath(new URL('../..', import.meta.url)));
const sourceDir = path.join(root, 'src');
const messagesPath = path.join(root, 'src', 'i18n', 'messages', 'de.json');
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== '__tests__' && entry.name !== 'i18n') {
        walk(fullPath);
      }
    } else if (entry.name.endsWith('.tsx')) {
      files.push(fullPath);
    }
  }
}

walk(sourceDir);

const uiAttributes = new Set(['title', 'placeholder', 'aria-label', 'alt']);

function looksHuman(text) {
  const trimmed = text.trim();
  if (trimmed.length < 2) return false;
  if (/^(https?:|\/|\.\/|#)/.test(trimmed)) return false;
  if (/^[a-z0-9_:.\-[\]/\s]+$/.test(trimmed)) return false;
  if (/^[A-Z_]+$/.test(trimmed)) return false;
  if (!/[A-Za-zÄÖÜäöüß]/.test(trimmed)) return false;
  return /[A-ZÄÖÜäöüß]/.test(trimmed) || /[äöüß]/.test(trimmed);
}

const strings = new Set();

for (const file of files) {
  const sourceText = fs.readFileSync(file, 'utf8');
  const sourceFile = ts.createSourceFile(
    file,
    sourceText,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );

  const visit = (node) => {
    if (ts.isJsxText(node)) {
      const text = normalizeUiText(node.getText());
      if (text && /[A-Za-zÄÖÜäöüß]/.test(text)) {
        strings.add(text);
      }
    } else if (
      ts.isJsxAttribute(node) &&
      node.initializer &&
      ts.isStringLiteral(node.initializer) &&
      uiAttributes.has(node.name.getText())
    ) {
      const text = normalizeUiText(node.initializer.text);
      if (text && /[A-Za-zÄÖÜäöüß]/.test(text)) {
        strings.add(text);
      }
    } else if (
      (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) &&
      !(
        node.parent &&
        (ts.isImportDeclaration(node.parent) ||
          ts.isExportDeclaration(node.parent) ||
          ts.isJsxAttribute(node.parent) ||
          (ts.isPropertyAssignment(node.parent) && node.parent.name === node))
      )
    ) {
      const text = normalizeUiText(node.text);
      if (looksHuman(text)) {
        strings.add(text);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
}

const catalog = JSON.parse(fs.readFileSync(messagesPath, 'utf8'));
const ui = catalog.ui && typeof catalog.ui === 'object' ? catalog.ui : {};

for (const text of strings) {
  const hash = hashUiText(text);
  if (ui[hash] && ui[hash] !== text) {
    throw new Error(`Hash-Kollision für ${hash}: "${ui[hash]}" vs "${text}"`);
  }
  ui[hash] = text;
}

catalog.ui = Object.fromEntries(
  Object.entries(ui).sort(([left], [right]) => left.localeCompare(right))
);

fs.writeFileSync(messagesPath, `${JSON.stringify(catalog, null, 2)}\n`, 'utf8');
console.log(
  `${strings.size} UI-Textstellen gefunden, ${Object.keys(catalog.ui).length} Quelltexte im Katalog.`
);
