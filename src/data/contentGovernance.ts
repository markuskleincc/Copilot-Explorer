import type {
  ContentGovernanceEntry,
  ContentKind,
  ContentSourceRef,
  PracticeRecipe,
} from '../types/domain';
import { COMPARISON_CRITERIA } from './comparison';
import { KNOWLEDGE_MODULES } from './knowledgeLibrary';
import { LAB_MODULES } from './labs';
import { PRODUCTS } from './products';
import { WORKBENCH_PRESETS } from './promptBuilder';
import { QUIZ_QUESTIONS } from './quiz';
import { PRACTICE_RECIPES } from './recipes';
import { ROLE_PATHS } from './rolePaths';
import { SOURCE_MAP } from './sources';

export const CONTENT_VERSION = '1.0';

type GovernanceOverride = Partial<
  Pick<
    ContentGovernanceEntry,
    'owner' | 'version' | 'lastReviewed' | 'reviewStatus' | 'sources'
  >
>;

/**
 * Einzige Stelle, an der fachliche Prüfungen nachgetragen werden.
 * Solange ein Inhalt hier nicht auftaucht, bleibt er "Freigabe ausstehend".
 */
const REVIEW_OVERRIDES: Record<string, GovernanceOverride> = {};

function withOverride(entry: ContentGovernanceEntry): ContentGovernanceEntry {
  const override = REVIEW_OVERRIDES[entry.key];
  return override ? { ...entry, ...override } : entry;
}

function sourcesFromIds(ids: string[]): ContentSourceRef[] {
  return ids.flatMap((id) => {
    const source = SOURCE_MAP[id];
    return source ? [{ title: source.title, url: source.url }] : [];
  });
}

function recipeSources(recipe: PracticeRecipe): ContentSourceRef[] {
  return recipe.learnUrl
    ? [{ title: recipe.learnTitle ?? 'Microsoft Learn', url: recipe.learnUrl }]
    : [];
}

function uniqueSources(sources: ContentSourceRef[]): ContentSourceRef[] {
  const seen = new Set<string>();
  return sources.filter((source) => {
    const key = source.url ?? source.title;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

const recipeById = new Map(PRACTICE_RECIPES.map((recipe) => [recipe.id, recipe]));
const labById = new Map(LAB_MODULES.map((lab) => [lab.id, lab]));
const quizById = new Map(QUIZ_QUESTIONS.map((question) => [question.id, question]));

const recipeEntries: ContentGovernanceEntry[] = PRACTICE_RECIPES.map((recipe) =>
  withOverride({
    key: `recipe:${recipe.id}`,
    kind: 'recipe',
    title: recipe.title,
    context: recipe.role,
    owner: `Fachredaktion ${recipe.role ?? 'Microsoft 365'}`,
    version: CONTENT_VERSION,
    lastReviewed: null,
    reviewStatus: 'ausstehend',
    sources: recipeSources(recipe),
  })
);

const labEntries: ContentGovernanceEntry[] = LAB_MODULES.map((lab) =>
  withOverride({
    key: `lab:${lab.id}`,
    kind: 'lab',
    title: lab.title,
    context: `Modul ${lab.number}`,
    owner: 'Fachredaktion Lernpfade',
    version: CONTENT_VERSION,
    lastReviewed: null,
    reviewStatus: 'ausstehend',
    sources: sourcesFromIds(lab.sourceIds),
  })
);

const quizEntries: ContentGovernanceEntry[] = QUIZ_QUESTIONS.map((question) =>
  withOverride({
    key: `quiz:${question.id}`,
    kind: 'quiz',
    title: question.question,
    context: question.topic,
    owner: 'Fachredaktion Wissenscheck',
    version: CONTENT_VERSION,
    lastReviewed: null,
    reviewStatus: 'ausstehend',
    sources: sourcesFromIds([question.sourceId]),
  })
);

const knowledgeEntries: ContentGovernanceEntry[] = KNOWLEDGE_MODULES.map((module) =>
  withOverride({
    key: `knowledge:${module.id}`,
    kind: 'knowledge',
    title: module.title,
    context: `${module.id} · ${module.level}`,
    owner: 'KiKA-Redaktion',
    version: CONTENT_VERSION,
    lastReviewed: null,
    reviewStatus: 'ausstehend',
    sources: module.publicLearningResources.map((resource) => ({
      title: resource.title,
      url: resource.url,
    })),
  })
);

const presetEntries: ContentGovernanceEntry[] = WORKBENCH_PRESETS.map((preset) =>
  withOverride({
    key: `preset:${preset.id}`,
    kind: 'preset',
    title: preset.label,
    context: 'Prompt-Baukasten',
    owner: 'Redaktion Prompt-Baukasten',
    version: CONTENT_VERSION,
    lastReviewed: null,
    reviewStatus: 'ausstehend',
    sources: [{ title: 'Eigene Vorlage im Prompt-Baukasten' }],
  })
);

const pathEntries: ContentGovernanceEntry[] = ROLE_PATHS.map((path) => {
  const sources: ContentSourceRef[] = [];
  for (const recipeId of path.recipeIds) {
    const recipe = recipeById.get(recipeId);
    if (recipe) {
      sources.push(...recipeSources(recipe));
    }
  }
  const lab = labById.get(path.labId);
  if (lab) {
    sources.push(...sourcesFromIds(lab.sourceIds));
  }
  for (const questionId of path.quizQuestionIds) {
    const question = quizById.get(questionId);
    if (question) {
      sources.push(...sourcesFromIds([question.sourceId]));
    }
  }

  return withOverride({
    key: `path:${path.id}`,
    kind: 'path',
    title: path.title,
    context: path.role,
    owner: `Fachredaktion ${path.role}`,
    version: CONTENT_VERSION,
    lastReviewed: null,
    reviewStatus: 'ausstehend',
    sources: uniqueSources(sources),
  });
});

const productEntries: ContentGovernanceEntry[] = PRODUCTS.map((product) =>
  withOverride({
    key: `product:${product.id}`,
    kind: 'product',
    title: product.name,
    context: product.subtitle,
    owner: 'Fachredaktion Werkzeuge',
    version: CONTENT_VERSION,
    lastReviewed: null,
    reviewStatus: 'ausstehend',
    sources: sourcesFromIds(product.sourceIds),
  })
);

const criterionEntries: ContentGovernanceEntry[] = COMPARISON_CRITERIA.map(
  (criterion) => {
    const sourceIds = Array.from(
      new Set(Object.values(criterion.values).map((cell) => cell.sourceId))
    );
    return withOverride({
      key: `criterion:${criterion.id}`,
      kind: 'criterion',
      title: criterion.label,
      context: criterion.category,
      owner: 'Fachredaktion Vergleich',
      version: CONTENT_VERSION,
      lastReviewed: null,
      reviewStatus: 'ausstehend',
      sources: sourcesFromIds(sourceIds),
    });
  }
);

export const CONTENT_GOVERNANCE: ContentGovernanceEntry[] = [
  ...recipeEntries,
  ...labEntries,
  ...quizEntries,
  ...knowledgeEntries,
  ...presetEntries,
  ...pathEntries,
  ...productEntries,
  ...criterionEntries,
];

export function getGovernanceEntry(
  kind: ContentKind,
  id: string
): ContentGovernanceEntry | undefined {
  return CONTENT_GOVERNANCE.find((entry) => entry.key === `${kind}:${id}`);
}
