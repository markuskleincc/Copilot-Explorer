#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { hashUiText, normalizeUiText } from './lib.mjs';

const root = path.resolve(fileURLToPath(new URL('../..', import.meta.url)));
const sourceDir = path.join(root, 'src');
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
const totals = [];
const catalog = JSON.parse(
  fs.readFileSync(path.join(root, 'src', 'i18n', 'messages', 'de.json'), 'utf8')
);
const uiCatalog = catalog.ui ?? {};
let covered = 0;
let open = 0;

for (const file of files) {
  const sourceText = fs.readFileSync(file, 'utf8');
  const sourceFile = ts.createSourceFile(
    file,
    sourceText,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );
  let count = 0;
  const visit = (node) => {
    if (ts.isJsxText(node)) {
      const text = normalizeUiText(node.getText());
      if (/[A-Za-zÄÖÜäöüß]/.test(text)) {
        count += 1;
        if (uiCatalog[hashUiText(text)]) covered += 1;
        else open += 1;
      }
    } else if (
      ts.isJsxAttribute(node) &&
      node.initializer &&
      ts.isStringLiteral(node.initializer) &&
      uiAttributes.has(node.name.getText()) &&
      /[A-Za-zÄÖÜäöüß]/.test(node.initializer.text)
    ) {
      count += 1;
      const text = normalizeUiText(node.initializer.text);
      if (uiCatalog[hashUiText(text)]) covered += 1;
      else open += 1;
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  if (count > 0) {
    totals.push([path.relative(root, file), count]);
  }
}

totals.sort((a, b) => b[1] - a[1]);
const total = totals.reduce((sum, [, count]) => sum + count, 0);
console.log(`Hardcodierte UI-Textstellen (JSX-Text + UI-Attribute): ${total}`);
console.log(
  `Davon im UI-Katalog: ${covered}; noch ohne Katalogeintrag: ${open}`
);
for (const [file, count] of totals) {
  console.log(`${String(count).padStart(4)}  ${file}`);
}
console.log(
  'Hinweis: Das ist eine Bestandsaufnahme der JSX-Strings; Texte in Datenmodulen und dynamisch zusammengesetzte Strings sind nicht enthalten. Die JSX-Texte werden über die Laufzeit-Übersetzungsschicht angewendet.'
);
