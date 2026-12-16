import { describe, expect, it } from 'vitest';
import { COMPARISON_CRITERIA } from '../data/comparison';
import { CONTENT_GOVERNANCE } from '../data/contentGovernance';
import { KNOWLEDGE_MODULES } from '../data/knowledgeLibrary';
import { LAB_MODULES } from '../data/labs';
import { WORKBENCH_PRESETS } from '../data/promptBuilder';
import { PRODUCTS } from '../data/products';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { PRACTICE_RECIPES } from '../data/recipes';
import { ROLE_PATHS } from '../data/rolePaths';

describe('Content-Betrieb', () => {
  it('erfasst jeden Inhalt genau einmal', () => {
    const keys = CONTENT_GOVERNANCE.map((entry) => entry.key);
    expect(new Set(keys).size).toBe(keys.length);

    const expectedKeys = [
      ...PRACTICE_RECIPES.map((recipe) => `recipe:${recipe.id}`),
      ...LAB_MODULES.map((lab) => `lab:${lab.id}`),
      ...QUIZ_QUESTIONS.map((question) => `quiz:${question.id}`),
      ...KNOWLEDGE_MODULES.map((module) => `knowledge:${module.id}`),
      ...WORKBENCH_PRESETS.map((preset) => `preset:${preset.id}`),
      ...ROLE_PATHS.map((path) => `path:${path.id}`),
      ...PRODUCTS.map((product) => `product:${product.id}`),
      ...COMPARISON_CRITERIA.map((criterion) => `criterion:${criterion.id}`),
    ].sort();

    expect([...keys].sort()).toEqual(expectedKeys);
  });

  it('gibt jedem Inhalt Owner, Version, Prüfstatus und mindestens eine Quelle', () => {
    for (const entry of CONTENT_GOVERNANCE) {
      expect(entry.owner.trim().length).toBeGreaterThan(0);
      expect(entry.version.trim().length).toBeGreaterThan(0);
      expect(entry.sources.length).toBeGreaterThan(0);
      expect(['ausstehend', 'geprueft', 'veraltet']).toContain(entry.reviewStatus);
      if (entry.lastReviewed !== null) {
        expect(entry.lastReviewed).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });
});
