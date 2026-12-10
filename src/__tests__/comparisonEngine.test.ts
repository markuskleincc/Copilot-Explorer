import { describe, expect, it } from 'vitest';
import { COMPARISON_CRITERIA } from '../data/comparison';
import {
  filterComparisonCriteria,
  hasCriterionDifference,
  summarizeComparison,
} from '../logic/comparisonEngine';

describe('comparisonEngine', () => {
  it('erkennt Unterschiede zwischen Projekten und Workspaces', () => {
    const criterion = COMPARISON_CRITERIA[0];
    expect(hasCriterionDifference(criterion, ['projects', 'workspaces'])).toBe(true);
  });

  it('filtert korrekt nach Nur-Unterschiede und Suchbegriff', () => {
    const filtered = filterComparisonCriteria(COMPARISON_CRITERIA, {
      selectedTools: ['projects', 'workspaces'],
      category: 'Alle',
      onlyDifferences: true,
      searchQuery: 'Cowork',
    });
    expect(filtered.length).toBeGreaterThan(0);
    expect(filtered.some((c) => c.id === 'cowork-unterstuetzung')).toBe(true);
  });

  it('berechnet Gemeinsamkeiten und Unterschiedsanzahl', () => {
    const summary = summarizeComparison(COMPARISON_CRITERIA, [
      'projects',
      'notebooks',
      'workspaces',
    ]);
    expect(summary.differencesCount).toBeGreaterThan(0);
    expect(summary.commonalities).toContain('Lizenzvoraussetzungen');
  });
});
