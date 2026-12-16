import { describe, expect, it } from 'vitest';
import { COMPARISON_CRITERIA } from '../data/comparison';
import { KNOWLEDGE_MODULES } from '../data/knowledgeLibrary';
import { LAB_MODULES } from '../data/labs';
import { PRODUCTS } from '../data/products';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { PRACTICE_RECIPES } from '../data/recipes';
import { SOURCE_MAP, SOURCES } from '../data/sources';
import {
  WORKBENCH_AUDIENCES,
  WORKBENCH_FORMATS,
  WORKBENCH_GOALS,
  WORKBENCH_GUARDS,
  WORKBENCH_PRESETS,
} from '../data/promptBuilder';

describe('dataIntegrity', () => {
  it('hat mindestens 10 Quizfragen, 5 Lernmodule und 14 Vergleichskriterien', () => {
    expect(QUIZ_QUESTIONS.length).toBeGreaterThanOrEqual(10);
    expect(LAB_MODULES.length).toBeGreaterThanOrEqual(5);
    expect(COMPARISON_CRITERIA.length).toBeGreaterThanOrEqual(14);
    expect(PRODUCTS.length).toBe(11);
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
      KNOWLEDGE_MODULES,
      LAB_MODULES,
      QUIZ_QUESTIONS,
      SOURCES,
    }).toLowerCase();

    expect(serialized).not.toContain('sharepoint.com');
    expect(serialized).not.toContain('teams.microsoft.com');
    expect(serialized).not.toContain('.loop');
    expect(serialized).not.toContain('.mp4');
  });

  it('hat gültige Wissensbibliothek-Module mit HTTPS-Quellen und je 3 Fragen', () => {
    expect(KNOWLEDGE_MODULES.length).toBeGreaterThanOrEqual(3);
    for (const mod of KNOWLEDGE_MODULES) {
      expect(mod.knowledgeQuestions).toHaveLength(3);
      for (const res of mod.publicLearningResources) {
        expect(res.url.startsWith('https://')).toBe(true);
      }
    }
  });

  it('deckt im Funktionsvergleich alle 11 Werkzeuge in jedem Kriterium mit gültiger Quelle ab', () => {
    for (const criterion of COMPARISON_CRITERIA) {
      for (const product of PRODUCTS) {
        const cell = criterion.values[product.id];
        expect(cell).toBeDefined();
        expect(cell.value.length).toBeGreaterThan(0);
        expect(SOURCE_MAP[cell.sourceId]).toBeDefined();
      }
    }
  });

  it('verlinkt bei Werkzeugen und Rezepten auf gültige kostenlose Microsoft-Learn-Schulungen', () => {
    for (const product of PRODUCTS) {
      expect(product.freeTrainingUrl?.startsWith('https://learn.microsoft.com/')).toBe(
        true
      );
    }
    for (const recipe of PRACTICE_RECIPES) {
      expect(recipe.learnUrl?.startsWith('https://learn.microsoft.com/')).toBe(true);
    }
  });

  it('gibt jedem Praxis-Rezept Erfolgskriterium, Prüfschritt und Folgeaktion', () => {
    expect(PRACTICE_RECIPES.length).toBeGreaterThan(0);
    for (const recipe of PRACTICE_RECIPES) {
      expect(recipe.timeSavedEstimate.trim().length).toBeGreaterThan(0);
      expect(recipe.successCriterion.trim().length).toBeGreaterThan(20);
      expect(recipe.verificationStep.trim().length).toBeGreaterThan(20);
      expect(recipe.followUpAction.trim().length).toBeGreaterThan(20);
    }
  });

  it('gibt jeder der neuen Rollen eigene Praxis-Rezepte', () => {
    expect(
      PRACTICE_RECIPES.filter((recipe) => recipe.role === 'Finance & Controlling').length
    ).toBeGreaterThanOrEqual(3);
    expect(
      PRACTICE_RECIPES.filter(
        (recipe) => recipe.role === 'Marketing & Kommunikation'
      ).length
    ).toBeGreaterThanOrEqual(3);
  });

  it('hat eindeutige IDs und gültige Verweise für Quiz, Lernmodule und Prompt-Vorlagen', () => {
    const quizIds = QUIZ_QUESTIONS.map((question) => question.id);
    expect(new Set(quizIds).size).toBe(quizIds.length);

    const labIds = new Set(LAB_MODULES.map((lab) => lab.id));
    for (const question of QUIZ_QUESTIONS) {
      expect(labIds.has(question.recommendedLabId)).toBe(true);
      expect(question.correctOptionIds.length).toBeGreaterThan(0);
      for (const optionId of question.correctOptionIds) {
        expect(question.options.some((option) => option.id === optionId)).toBe(true);
      }
    }

    for (const collection of [
      WORKBENCH_GOALS,
      WORKBENCH_AUDIENCES,
      WORKBENCH_FORMATS,
      WORKBENCH_GUARDS,
      WORKBENCH_PRESETS,
    ]) {
      const ids = collection.map((entry) => entry.id);
      expect(new Set(ids).size).toBe(ids.length);
    }

    const goalIds = new Set(WORKBENCH_GOALS.map((entry) => entry.id));
    const audienceIds = new Set(WORKBENCH_AUDIENCES.map((entry) => entry.id));
    const formatIds = new Set(WORKBENCH_FORMATS.map((entry) => entry.id));
    const guardIds = new Set(WORKBENCH_GUARDS.map((entry) => entry.id));

    for (const preset of WORKBENCH_PRESETS) {
      expect(goalIds.has(preset.goalId)).toBe(true);
      expect(audienceIds.has(preset.audienceId)).toBe(true);
      expect(formatIds.has(preset.formatId)).toBe(true);
      for (const guardId of preset.guards) {
        expect(guardIds.has(guardId)).toBe(true);
      }
    }
  });
});
