import { KNOWLEDGE_MODULES } from '../data/knowledgeLibrary';
import { LAB_MODULES } from '../data/labs';
import { MICROSOFT_LEARN_CATALOG } from '../data/microsoftLearnCatalog';
import { PRODUCTS } from '../data/products';
import { WORKBENCH_PRESETS } from '../data/promptBuilder';
import { PRACTICE_RECIPES } from '../data/recipes';
import { ROLE_PATHS } from '../data/rolePaths';

export type SearchItemType =
  | 'tool'
  | 'recipe'
  | 'lab'
  | 'knowledge'
  | 'preset'
  | 'role'
  | 'learn';

export interface SearchDocument {
  id: string;
  entityId: string;
  type: SearchItemType;
  title: string;
  subtitle: string;
  meta?: string;
  externalUrl?: string;
  /** Normalisierte Suchfelder mit Gewichtung für schnelles Instant-Matching. */
  titleLower: string;
  subtitleLower: string;
  bodyLower: string;
}

export interface SearchResult extends SearchDocument {
  score: number;
}

export const SEARCH_TYPE_LABELS: Record<SearchItemType, string> = {
  tool: 'Werkzeug',
  recipe: 'Rezept',
  lab: 'Lernmodul',
  knowledge: 'Wissen',
  preset: 'Prompt',
  role: 'Rollenpfad',
  learn: 'Learn',
};

export const POPULAR_SEARCH_TERMS = [
  'Vertragsagent',
  'Facilitator',
  'Copilot Pages',
  'Excel',
  'Outlook',
  'Datenschutz',
];

function buildIndex(): SearchDocument[] {
  const docs: SearchDocument[] = [];

  for (const product of PRODUCTS) {
    const deep = product.deepDive;
    const body = [
      product.shortDescription,
      product.primaryPurpose,
      product.whatItDoesBetter,
      product.typicalUseCase,
      product.licenseSummary ?? '',
      product.whenNotToUse ?? '',
      product.statusBadge,
      ...product.keyStrengths,
      ...product.knownLimitations,
      deep?.accessPath ?? '',
      deep?.whoCanUse ?? '',
      deep?.worksStandalone ?? '',
      deep?.boundaryNote ?? '',
      ...(deep?.beforeYouStart ?? []),
      ...(deep?.howToUseSteps.map((s) => `${s.title} ${s.detail}`) ?? []),
      ...(deep?.synergies.map((s) => `${s.name} ${s.howTheyConnect}`) ?? []),
    ]
      .join(' ')
      .toLowerCase();

    docs.push({
      id: `tool:${product.id}`,
      entityId: product.id,
      type: 'tool',
      title: product.name,
      subtitle: product.shortDescription,
      meta: product.statusBadge,
      titleLower: product.name.toLowerCase(),
      subtitleLower: `${product.subtitle} ${product.statusBadge}`.toLowerCase(),
      bodyLower: body,
    });
  }

  for (const recipe of PRACTICE_RECIPES) {
    const body = [
      recipe.situation,
      recipe.toolName,
      recipe.role ?? '',
      recipe.copyPrompt,
      recipe.beforeExample,
      ...recipe.afterExample,
      recipe.pitfall ?? '',
    ]
      .join(' ')
      .toLowerCase();

    docs.push({
      id: `recipe:${recipe.id}`,
      entityId: recipe.id,
      type: 'recipe',
      title: recipe.title,
      subtitle: recipe.situation,
      meta: recipe.role ?? recipe.toolName,
      titleLower: recipe.title.toLowerCase(),
      subtitleLower: `${recipe.role ?? ''} ${recipe.toolName}`.toLowerCase(),
      bodyLower: body,
    });
  }

  for (const lab of LAB_MODULES) {
    const body = [
      lab.situation,
      lab.learningGoal,
      lab.practiceExample,
      ...lab.steps.map((s) => `${s.title} ${s.instruction}`),
    ]
      .join(' ')
      .toLowerCase();

    docs.push({
      id: `lab:${lab.id}`,
      entityId: lab.id,
      type: 'lab',
      title: lab.title,
      subtitle: lab.learningGoal,
      meta: `Modul ${lab.number} · ${lab.durationMinutes} Min.`,
      titleLower: lab.title.toLowerCase(),
      subtitleLower: `modul ${lab.number} ${lab.relatedTools.join(' ')}`.toLowerCase(),
      bodyLower: body,
    });
  }

  for (const mod of KNOWLEDGE_MODULES) {
    const body = [
      mod.category,
      mod.learningObjective,
      mod.explanation,
      ...mod.keyTakeaways,
    ]
      .join(' ')
      .toLowerCase();

    docs.push({
      id: `knowledge:${mod.id}`,
      entityId: mod.id,
      type: 'knowledge',
      title: mod.title,
      subtitle: mod.learningObjective,
      meta: `${mod.category} · ${mod.level}`,
      titleLower: mod.title.toLowerCase(),
      subtitleLower: `${mod.category} ${mod.level} ${mod.id}`.toLowerCase(),
      bodyLower: body,
    });
  }

  for (const preset of WORKBENCH_PRESETS) {
    docs.push({
      id: `preset:${preset.id}`,
      entityId: preset.id,
      type: 'preset',
      title: preset.label,
      subtitle: preset.topic,
      meta: 'Prompt-Vorlage',
      titleLower: preset.label.toLowerCase(),
      subtitleLower: preset.topic.toLowerCase(),
      bodyLower: `${preset.label} ${preset.topic} ${preset.guards.join(' ')}`.toLowerCase(),
    });
  }

  for (const path of ROLE_PATHS) {
    docs.push({
      id: `role:${path.id}`,
      entityId: path.id,
      type: 'role',
      title: path.title,
      subtitle: path.goal,
      meta: path.role,
      titleLower: `${path.role} ${path.title}`.toLowerCase(),
      subtitleLower: path.goal.toLowerCase(),
      bodyLower: `${path.role} ${path.title} ${path.goal}`.toLowerCase(),
    });
  }

  for (const entry of MICROSOFT_LEARN_CATALOG) {
    docs.push({
      id: `learn:${entry.id}`,
      entityId: entry.id,
      type: 'learn',
      title: entry.title,
      subtitle: entry.summary,
      meta: entry.kind,
      externalUrl: entry.url,
      titleLower: entry.title.toLowerCase(),
      subtitleLower: `${entry.kind} ${entry.toolIds.join(' ')}`.toLowerCase(),
      bodyLower: `${entry.title} ${entry.summary} ${entry.kind} ${entry.toolIds.join(' ')}`.toLowerCase(),
    });
  }

  return docs;
}

export const GLOBAL_SEARCH_INDEX: SearchDocument[] = buildIndex();

function scoreDocument(doc: SearchDocument, tokens: string[], rawQuery: string): number {
  let score = 0;

  for (const token of tokens) {
    const inTitle = doc.titleLower.includes(token);
    const inSubtitle = doc.subtitleLower.includes(token);
    const inBody = doc.bodyLower.includes(token);
    if (!inTitle && !inSubtitle && !inBody) {
      return 0;
    }
    if (inTitle) score += 35;
    if (doc.titleLower.startsWith(token)) score += 20;
    if (inSubtitle) score += 18;
    if (inBody) score += 6;
  }

  if (doc.titleLower === rawQuery) score += 100;
  else if (doc.titleLower.includes(rawQuery)) score += 40;

  // Werkzeuge und Rezepte leicht bevorzugen bei Gleichstand
  if (doc.type === 'tool') score += 4;
  if (doc.type === 'recipe') score += 2;

  return score;
}

export function searchGlobalIndex(
  query: string,
  activeType: SearchItemType | 'all' = 'all',
  limit = 40
): SearchResult[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    const defaultDocs =
      activeType === 'all'
        ? GLOBAL_SEARCH_INDEX.filter((doc) => doc.type === 'tool')
        : GLOBAL_SEARCH_INDEX.filter((doc) => doc.type === activeType);
    return defaultDocs.slice(0, limit).map((doc) => ({ ...doc, score: 1 }));
  }

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const scored: SearchResult[] = [];

  for (const doc of GLOBAL_SEARCH_INDEX) {
    if (activeType !== 'all' && doc.type !== activeType) {
      continue;
    }
    const score = scoreDocument(doc, tokens, normalized);
    if (score > 0) {
      scored.push({ ...doc, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, 'de'));
  return scored.slice(0, limit);
}

export function countMatchesByType(query: string): Record<SearchItemType | 'all', number> {
  const counts: Record<SearchItemType | 'all', number> = {
    all: 0,
    tool: 0,
    recipe: 0,
    lab: 0,
    knowledge: 0,
    preset: 0,
    role: 0,
    learn: 0,
  };
  const normalized = query.trim().toLowerCase();
  const tokens = normalized.split(/\s+/).filter(Boolean);

  for (const doc of GLOBAL_SEARCH_INDEX) {
    if (!normalized || scoreDocument(doc, tokens, normalized) > 0) {
      counts[doc.type] += 1;
      counts.all += 1;
    }
  }
  return counts;
}

export function splitHighlightSegments(
  text: string,
  query: string
): { text: string; match: boolean }[] {
  const trimmed = query.trim();
  if (!trimmed) {
    return [{ text, match: false }];
  }
  const tokens = trimmed
    .split(/\s+/)
    .filter((token) => token.length >= 2)
    .map((token) => token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (tokens.length === 0) {
    return [{ text, match: false }];
  }
  const regex = new RegExp(`(${tokens.join('|')})`, 'gi');
  const parts = text.split(regex);
  const check = new RegExp(`^(${tokens.join('|')})$`, 'i');
  return parts
    .filter((part) => part.length > 0)
    .map((part) => ({ text: part, match: check.test(part) }));
}
