import { describe, expect, it } from 'vitest';
import { COMPARISON_CRITERIA } from '../data/comparison';
import { LAB_MODULES } from '../data/labs';
import { PRODUCTS } from '../data/products';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { SOURCE_MAP, SOURCES } from '../data/sources';

describe('dataIntegrity', () => {
  it('hat mindestens 10 Quizfragen, 5 Lernmodule und 14 Vergleichskriterien', () => {
    expect(QUIZ_QUESTIONS.length).toBeGreaterThanOrEqual(10);
    expect(LAB_MODULES.length).toBeGreaterThanOrEqual(5);
    expect(COMPARISON_CRITERIA.length).toBeGreaterThanOrEqual(14);
    expect(PRODUCTS.length).toBe(3);
  });

  it('verweist nur auf gültige Quellen und HTTPS-Links', () => {
    for (const source of SOURCES) {
      expect(source.url.startsWith('https://')).toBe(true);
    }
    for (const product of PRODUCTS) {
      for (const sid of product.sourceIds) {
        expect(SOURCE_MAP[sid]).toBeDefined();
      }
    }
    for (const q of QUIZ_QUESTIONS) {
      expect(SOURCE_MAP[q.sourceId]).toBeDefined();
    }
  });

  it('enthält keine internen Links oder Aufzeichnungsdateien', () => {
    const serialized = JSON.stringify({
      PRODUCTS,
      COMPARISON_CRITERIA,
      LAB_MODULES,
      QUIZ_QUESTIONS,
      SOURCES,
    }).toLowerCase();

    expect(serialized).not.toContain('sharepoint.com');
    expect(serialized).not.toContain('teams.microsoft.com');
    expect(serialized).not.toContain('.loop');
    expect(serialized).not.toContain('.mp4');
  });
});
