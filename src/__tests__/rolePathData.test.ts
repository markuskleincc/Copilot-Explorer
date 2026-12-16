import { describe, expect, it } from 'vitest';
import { LAB_MODULES } from '../data/labs';
import { WORKBENCH_PRESETS } from '../data/promptBuilder';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { PRACTICE_RECIPES } from '../data/recipes';
import { ROLE_PATHS } from '../data/rolePaths';

describe('Rollenpfade', () => {
  it('deckt jede Rolle mit Rezepten genau einmal ab', () => {
    const recipeRoles = Array.from(
      new Set(PRACTICE_RECIPES.map((recipe) => recipe.role))
    ).sort();
    const pathRoles = ROLE_PATHS.map((path) => path.role).sort();

    expect(pathRoles).toEqual(recipeRoles);
    expect(new Set(ROLE_PATHS.map((path) => path.id)).size).toBe(ROLE_PATHS.length);
  });

  it('verweist nur auf vorhandene Rezepte, Lernmodule, Quizfragen und Prompt-Vorlagen', () => {
    const recipeIds = new Set(PRACTICE_RECIPES.map((recipe) => recipe.id));
    const labIds = new Set(LAB_MODULES.map((lab) => lab.id));
    const quizIds = new Set(QUIZ_QUESTIONS.map((question) => question.id));
    const presetIds = new Set(WORKBENCH_PRESETS.map((preset) => preset.id));

    for (const path of ROLE_PATHS) {
      expect(path.recipeIds.length).toBeGreaterThanOrEqual(2);
      expect(path.quizQuestionIds.length).toBeGreaterThanOrEqual(3);
      expect(path.promptPresetIds.length).toBeGreaterThanOrEqual(1);
      expect(labIds.has(path.labId)).toBe(true);

      for (const recipeId of path.recipeIds) {
        expect(recipeIds.has(recipeId)).toBe(true);
      }
      for (const questionId of path.quizQuestionIds) {
        expect(quizIds.has(questionId)).toBe(true);
      }
      for (const presetId of path.promptPresetIds) {
        expect(presetIds.has(presetId)).toBe(true);
      }

      expect(new Set(path.recipeIds).size).toBe(path.recipeIds.length);
      expect(new Set(path.quizQuestionIds).size).toBe(path.quizQuestionIds.length);
      expect(new Set(path.promptPresetIds).size).toBe(path.promptPresetIds.length);
    }
  });
});
