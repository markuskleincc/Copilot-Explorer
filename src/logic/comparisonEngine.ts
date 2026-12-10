import type {
  CatalogToolId,
  ComparisonCriterion,
  CriterionCategory,
} from '../types/domain';

export interface ComparisonFilter {
  selectedTools: CatalogToolId[];
  category: CriterionCategory | 'Alle';
  onlyDifferences: boolean;
  searchQuery: string;
}

export function hasCriterionDifference(
  criterion: ComparisonCriterion,
  selectedTools: CatalogToolId[]
): boolean {
  if (selectedTools.length < 2) {
    return false;
  }
  const keys = selectedTools.map((toolId) => criterion.values[toolId]?.diffKey);
  return new Set(keys).size > 1;
}

export function filterComparisonCriteria(
  criteria: ComparisonCriterion[],
  filter: ComparisonFilter
): ComparisonCriterion[] {
  const normalizedQuery = filter.searchQuery.trim().toLowerCase();

  return criteria.filter((criterion) => {
    if (filter.category !== 'Alle' && criterion.category !== filter.category) {
      return false;
    }

    if (
      filter.onlyDifferences &&
      !hasCriterionDifference(criterion, filter.selectedTools)
    ) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const matchesLabel = criterion.label.toLowerCase().includes(normalizedQuery);
    const matchesDesc = criterion.description.toLowerCase().includes(normalizedQuery);
    const matchesValues = filter.selectedTools.some((toolId) =>
      criterion.values[toolId]?.value.toLowerCase().includes(normalizedQuery)
    );

    return matchesLabel || matchesDesc || matchesValues;
  });
}

export function summarizeComparison(
  criteria: ComparisonCriterion[],
  selectedTools: CatalogToolId[]
): { commonalities: string[]; differencesCount: number } {
  if (selectedTools.length < 2) {
    return { commonalities: [], differencesCount: 0 };
  }

  const commonalities: string[] = [];
  let differencesCount = 0;

  for (const criterion of criteria) {
    if (hasCriterionDifference(criterion, selectedTools)) {
      differencesCount += 1;
    } else {
      commonalities.push(criterion.label);
    }
  }

  return { commonalities, differencesCount };
}
