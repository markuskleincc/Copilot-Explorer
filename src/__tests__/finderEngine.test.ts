import { describe, expect, it } from 'vitest';
import {
  evaluateFinder,
  getTotalSteps,
  needsSharingQuestion,
  PRIMARY_GOAL_OPTIONS,
  WORK_MODE_OPTIONS,
} from '../logic/finderEngine';

describe('finderEngine', () => {
  it('liefert null bei fehlenden Antworten', () => {
    expect(evaluateFinder({})).toBeNull();
    expect(evaluateFinder({ workMode: 'solo' })).toBeNull();
    expect(evaluateFinder({ workMode: 'solo', primaryGoal: 'analyze_docs' })).toBeNull();
  });

  it('überspringt Frage 3 bei team-Arbeitsweise', () => {
    expect(
      needsSharingQuestion({ workMode: 'team', primaryGoal: 'coedit_docs' })
    ).toBe(false);
    expect(getTotalSteps({ workMode: 'team', primaryGoal: 'coedit_docs' })).toBe(2);
  });

  it('erzeugt für alle 18 Basis-Kombinationen eine gültige deterministische Empfehlung', () => {
    for (const wm of WORK_MODE_OPTIONS) {
      for (const pg of PRIMARY_GOAL_OPTIONS) {
        const base = { workMode: wm.value, primaryGoal: pg.value };
        const answers = needsSharingQuestion(base)
          ? { ...base, sharingIntent: 'share_later' as const }
          : base;

        const result1 = evaluateFinder(answers);
        const result2 = evaluateFinder(answers);

        expect(result1).not.toBeNull();
        expect(result1).toEqual(result2);
        expect(result1?.recommendedTool.length).toBeGreaterThan(0);
      }
    }
  });

  it('empfiehlt Copilot-Projekt bei rein persönlicher Arbeit', () => {
    const res = evaluateFinder({
      workMode: 'solo',
      primaryGoal: 'organize_chats',
    });
    expect(res?.recommendedTool).toBe('Copilot-Projekt');
  });

  it('empfiehlt Copilot Workspace bei Teamarbeit', () => {
    const res = evaluateFinder({
      workMode: 'team',
      primaryGoal: 'coedit_docs',
    });
    expect(res?.recommendedTool).toBe('Copilot Workspace');
  });

  it('empfiehlt Kombination bei hybridem Workflow mit späterer Übergabe', () => {
    const res = evaluateFinder({
      workMode: 'hybrid',
      primaryGoal: 'develop_concept',
    });
    expect(res?.isCombination).toBe(true);
    expect(res?.toolIds).toEqual(['projects', 'workspaces']);
  });
});
