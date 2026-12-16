import { describe, expect, it } from 'vitest';
import {
  evaluateFinder,
  getRefinementPrompt,
  getTotalSteps,
  needsRefinementQuestion,
  TASK_OPTIONS,
} from '../logic/finderEngine';
import { PRODUCTS } from '../data/products';

describe('finderEngine (Task-First)', () => {
  it('liefert null bei fehlenden Antworten', () => {
    expect(evaluateFinder({})).toBeNull();
    expect(evaluateFinder({ task: 'organize_workstream' })).toBeNull();
    expect(evaluateFinder({ task: 'build_automation' })).toBeNull();
  });

  it('überspringt Frage 2 bei eindeutigen Aufgaben (z. B. Tabellen auswerten)', () => {
    expect(needsRefinementQuestion({ task: 'analyze_data' })).toBe(false);
    expect(getTotalSteps({ task: 'analyze_data' })).toBe(1);
    expect(evaluateFinder({ task: 'analyze_data' })?.recommendedTool).toContain(
      'Analyst Agent'
    );
  });

  it('erzeugt für alle Aufgaben und Verfeinerungen gültige deterministische Empfehlungen', () => {
    for (const taskOpt of TASK_OPTIONS) {
      const refinement = getRefinementPrompt(taskOpt.value);
      if (!refinement) {
        const res = evaluateFinder({ task: taskOpt.value });
        expect(res).not.toBeNull();
        expect(res?.recommendedTool.length).toBeGreaterThan(0);
      } else {
        for (const refOpt of refinement.options) {
          const res1 = evaluateFinder({
            task: taskOpt.value,
            refinement: refOpt.value,
          });
          const res2 = evaluateFinder({
            task: taskOpt.value,
            refinement: refOpt.value,
          });
          expect(res1).not.toBeNull();
          expect(res1).toEqual(res2);
        }
      }
    }
  });

  it('empfiehlt Agent Builder vs. Copilot Studio je nach Integrationsbedarf', () => {
    expect(
      evaluateFinder({
        task: 'build_automation',
        refinement: 'm365_knowledge_agent',
      })?.recommendedTool
    ).toBe('Agent Builder');

    expect(
      evaluateFinder({
        task: 'build_automation',
        refinement: 'external_workflow_agent',
      })?.recommendedTool
    ).toBe('Copilot Studio');
  });

  it('empfiehlt Kombination bei hybridem Arbeitsbereich', () => {
    const res = evaluateFinder({
      task: 'organize_workstream',
      refinement: 'hybrid_handover',
    });
    expect(res?.isCombination).toBe(true);
    expect(res?.toolIds).toEqual(['projects', 'workspaces']);
  });

  it('verknüpft passende Praxis-Rezepte (relatedRecipeId) für Meetings, Mails/Cowork und Excel', () => {
    expect(evaluateFinder({ task: 'meeting_workflow' })?.relatedRecipeId).toBe(
      'recipe-meeting-90s'
    );
    const coworkRec = evaluateFinder({ task: 'delegate_tasks' });
    expect(coworkRec?.relatedRecipeId).toBe('recipe-email-triage');
    expect(coworkRec?.relatedRecipeIds).toEqual([
      'recipe-email-triage',
      'recipe-outlook-commitments',
    ]);
    expect(evaluateFinder({ task: 'analyze_data' })?.relatedRecipeId).toBe(
      'recipe-excel-cleanup'
    );
    expect(
      evaluateFinder({ task: 'capture_share' })?.relatedRecipeId
    ).toBeUndefined();
  });

  it('führt jedes Werkzeug aus dem Lexikon in mindestens einer Finder-Empfehlung', () => {
    const discovered = new Set<string>();

    for (const task of TASK_OPTIONS) {
      const refinement = getRefinementPrompt(task.value);
      const refinements = refinement
        ? refinement.options.map((option) => option.value)
        : [undefined];

      for (const selectedRefinement of refinements) {
        const recommendation = evaluateFinder({
          task: task.value,
          refinement: selectedRefinement,
        });
        expect(recommendation).not.toBeNull();
        recommendation?.toolIds.forEach((toolId) => discovered.add(toolId));
        recommendation?.alternatives.forEach((alternative) => {
          if (alternative.toolId !== 'combination') {
            discovered.add(alternative.toolId);
          }
        });
      }
    }

    for (const product of PRODUCTS) {
      expect(discovered.has(product.id)).toBe(true);
    }
  });

  it('empfiehlt die neuen App-Oberflächen für die neuen Aufgaben', () => {
    const expectations = [
      ['ask_copilot', 'Copilot Chat'],
      ['write_document', 'Copilot in Word'],
      ['create_presentation', 'Copilot in PowerPoint'],
      ['manage_email', 'Copilot in Outlook'],
      ['team_collaboration', 'Copilot in Teams'],
      ['plan_work', 'Copilot in Planner'],
      ['develop_code', 'GitHub Copilot'],
    ] as const;

    for (const [task, expectedTool] of expectations) {
      expect(evaluateFinder({ task })?.recommendedTool).toBe(expectedTool);
    }

    expect(evaluateFinder({ task: 'analyze_data' })?.toolIds).toContain(
      'copilot-excel'
    );
  });
});
