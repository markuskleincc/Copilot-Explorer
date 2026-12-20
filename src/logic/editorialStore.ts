import { LAB_MODULES } from '../data/labs';
import { PRODUCTS } from '../data/products';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { PRACTICE_RECIPES } from '../data/recipes';
import { SOURCES } from '../data/sources';
import type {
  LabModule,
  PracticeRecipe,
  ProductInfo,
  QuizQuestion,
  SourceEntry,
} from '../types/domain';

export type EditorialArea = 'recipes' | 'labs' | 'tools' | 'quiz' | 'sources';

export interface EditorialEntry {
  id: string;
  area: EditorialArea;
  title: string;
  summary: string;
  categoryOrRole: string;
  urlOrRef?: string;
  details?: string;
  isCustom?: boolean;
  isModified?: boolean;
  updatedAt: string;
}

export interface LiveContentPatch {
  overrides: Record<EditorialArea, Record<string, EditorialEntry>>;
  deletedIds: Record<EditorialArea, string[]>;
}

export const EDITORIAL_STORAGE_KEY = 'copilot-explorer:live-content:v1';
export const CONTENT_UPDATED_EVENT = 'copilot-explorer:content-updated';

export const EDITORIAL_AREA_LABELS: Record<EditorialArea, string> = {
  recipes: 'Rezepte',
  labs: 'Lernmodule',
  tools: 'Werkzeuge',
  quiz: 'Quizfragen',
  sources: 'Quellen & Learn',
};

const EMPTY_PATCH = (): LiveContentPatch => ({
  overrides: { recipes: {}, labs: {}, tools: {}, quiz: {}, sources: {} },
  deletedIds: { recipes: [], labs: [], tools: [], quiz: [], sources: [] },
});

function canUseStorage(): boolean {
  try {
    return typeof window !== 'undefined' && Boolean(window.localStorage);
  } catch {
    return false;
  }
}

function notifyContentUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(CONTENT_UPDATED_EVENT));
  }
}

function readPatch(): LiveContentPatch {
  if (!canUseStorage()) return EMPTY_PATCH();
  try {
    const raw = window.localStorage.getItem(EDITORIAL_STORAGE_KEY);
    if (!raw) return EMPTY_PATCH();
    const parsed = JSON.parse(raw) as Partial<LiveContentPatch>;
    const empty = EMPTY_PATCH();
    return {
      overrides: {
        recipes: parsed.overrides?.recipes ?? empty.overrides.recipes,
        labs: parsed.overrides?.labs ?? empty.overrides.labs,
        tools: parsed.overrides?.tools ?? empty.overrides.tools,
        quiz: parsed.overrides?.quiz ?? empty.overrides.quiz,
        sources: parsed.overrides?.sources ?? empty.overrides.sources,
      },
      deletedIds: {
        recipes: parsed.deletedIds?.recipes ?? [],
        labs: parsed.deletedIds?.labs ?? [],
        tools: parsed.deletedIds?.tools ?? [],
        quiz: parsed.deletedIds?.quiz ?? [],
        sources: parsed.deletedIds?.sources ?? [],
      },
    };
  } catch {
    return EMPTY_PATCH();
  }
}

function writePatch(patch: LiveContentPatch): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(EDITORIAL_STORAGE_KEY, JSON.stringify(patch));
  } catch {
    // Speicherlimit oder blockierter Zugriff
  }
  notifyContentUpdated();
}

export function createEntryId(area: EditorialArea): string {
  const prefix = area.slice(0, 3).toUpperCase();
  return `LOCAL-${prefix}-${Date.now().toString(36).toUpperCase()}`;
}

export function getBaseEntries(area: EditorialArea): EditorialEntry[] {
  const now = '';
  if (area === 'recipes') {
    return PRACTICE_RECIPES.map((r) => ({
      id: r.id,
      area,
      title: r.title,
      summary: r.situation,
      categoryOrRole: r.role ?? r.toolName,
      urlOrRef: r.learnUrl ?? '',
      details: r.copyPrompt,
      updatedAt: now,
    }));
  }
  if (area === 'labs') {
    return LAB_MODULES.map((l) => ({
      id: l.id,
      area,
      title: l.title,
      summary: l.learningGoal,
      categoryOrRole: `Modul ${l.number} · ${l.durationMinutes} Min.`,
      urlOrRef: '',
      details: l.situation,
      updatedAt: now,
    }));
  }
  if (area === 'tools') {
    return PRODUCTS.map((p) => ({
      id: p.id,
      area,
      title: p.name,
      summary: p.shortDescription,
      categoryOrRole: p.statusBadge,
      urlOrRef: p.officialDocUrl,
      details: p.primaryPurpose,
      updatedAt: now,
    }));
  }
  if (area === 'quiz') {
    return QUIZ_QUESTIONS.map((q) => ({
      id: q.id,
      area,
      title: q.question,
      summary: q.explanation,
      categoryOrRole: q.topic,
      urlOrRef: q.sourceId,
      details: q.options.map((o) => `${o.id}) ${o.text}`).join('\n'),
      updatedAt: now,
    }));
  }
  return SOURCES.map((s) => ({
    id: s.id,
    area,
    title: s.title,
    summary: s.summary,
    categoryOrRole: s.publisher,
    urlOrRef: s.url,
    details: '',
    updatedAt: now,
  }));
}

export const editorialStore = {
  readPatch,

  listMerged(area: EditorialArea): EditorialEntry[] {
    const patch = readPatch();
    const deleted = new Set(patch.deletedIds[area]);
    const overrides = patch.overrides[area];
    const base = getBaseEntries(area);
    const baseIds = new Set(base.map((item) => item.id));

    const mergedBase = base
      .filter((item) => !deleted.has(item.id))
      .map((item) =>
        overrides[item.id]
          ? { ...overrides[item.id], isModified: true, isCustom: false }
          : item
      );

    const custom = Object.values(overrides)
      .filter((item) => !baseIds.has(item.id) && !deleted.has(item.id))
      .map((item) => ({ ...item, isCustom: true, isModified: false }));

    return [...custom, ...mergedBase];
  },

  upsert(entry: EditorialEntry): void {
    const patch = readPatch();
    const baseIds = new Set(getBaseEntries(entry.area).map((item) => item.id));
    patch.overrides[entry.area][entry.id] = {
      ...entry,
      isCustom: !baseIds.has(entry.id),
      isModified: baseIds.has(entry.id),
      updatedAt: new Date().toISOString(),
    };
    patch.deletedIds[entry.area] = patch.deletedIds[entry.area].filter(
      (id) => id !== entry.id
    );
    writePatch(patch);
  },

  remove(area: EditorialArea, id: string): void {
    const patch = readPatch();
    const baseIds = new Set(getBaseEntries(area).map((item) => item.id));
    delete patch.overrides[area][id];
    if (baseIds.has(id) && !patch.deletedIds[area].includes(id)) {
      patch.deletedIds[area].push(id);
    }
    writePatch(patch);
  },

  resetAll(): void {
    writePatch(EMPTY_PATCH());
  },

  countChanges(): number {
    const patch = readPatch();
    let total = 0;
    for (const area of ['recipes', 'labs', 'tools', 'quiz', 'sources'] as EditorialArea[]) {
      total += Object.keys(patch.overrides[area]).length;
      total += patch.deletedIds[area].length;
    }
    return total;
  },

  exportJson(): string {
    return JSON.stringify(readPatch(), null, 2);
  },

  importJson(raw: string): void {
    const parsed = JSON.parse(raw) as Partial<LiveContentPatch>;
    if (!parsed || typeof parsed !== 'object' || !parsed.overrides) {
      throw new Error('Ungültige JSON-Datei.');
    }
    const empty = EMPTY_PATCH();
    writePatch({
      overrides: {
        recipes: parsed.overrides.recipes ?? empty.overrides.recipes,
        labs: parsed.overrides.labs ?? empty.overrides.labs,
        tools: parsed.overrides.tools ?? empty.overrides.tools,
        quiz: parsed.overrides.quiz ?? empty.overrides.quiz,
        sources: parsed.overrides.sources ?? empty.overrides.sources,
      },
      deletedIds: {
        recipes: parsed.deletedIds?.recipes ?? [],
        labs: parsed.deletedIds?.labs ?? [],
        tools: parsed.deletedIds?.tools ?? [],
        quiz: parsed.deletedIds?.quiz ?? [],
        sources: parsed.deletedIds?.sources ?? [],
      },
    });
  },
};

export function getMergedRecipes(): PracticeRecipe[] {
  const patch = readPatch();
  const deleted = new Set(patch.deletedIds.recipes);
  const overrides = patch.overrides.recipes;
  const baseIds = new Set(PRACTICE_RECIPES.map((r) => r.id));

  const mergedBase = PRACTICE_RECIPES.filter((r) => !deleted.has(r.id)).map((r) => {
    const ov = overrides[r.id];
    if (!ov) return r;
    return {
      ...r,
      title: ov.title,
      situation: ov.summary,
      copyPrompt: ov.details || r.copyPrompt,
      learnUrl: ov.urlOrRef || r.learnUrl,
    };
  });

  const custom: PracticeRecipe[] = Object.values(overrides)
    .filter((entry) => !baseIds.has(entry.id) && !deleted.has(entry.id))
    .map((entry) => ({
      id: entry.id,
      title: entry.title,
      toolName: entry.categoryOrRole || 'Copilot Chat',
      role: (entry.categoryOrRole as PracticeRecipe['role']) || undefined,
      licenseTier: 'M365 Copilot Lizenz',
      timeSavedEstimate: 'Eigener Eintrag',
      difficulty: 'Sofort-Start',
      situation: entry.summary || 'Eigene Praxisaufgabe.',
      beforeExample: 'Vorher manuell bearbeitet.',
      afterExample: ['Strukturiertes Ergebnis nach eigener Vorgabe'],
      copyPrompt: entry.details || 'Hier eigenen Prompt eintragen.',
      steps: ['Datencheck wählen', 'Prompt kopieren und ausführen', 'Ergebnis prüfen'],
      successCriterion: 'Das Ergebnis erfüllt die selbst festgelegte Vorgabe.',
      verificationStep: 'Wichtige Aussagen und Quellen direkt im Original prüfen.',
      followUpAction: 'Ergebnis bei Bedarf im Team teilen.',
      learnUrl: entry.urlOrRef || 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    }));

  return [...custom, ...mergedBase];
}

export function getMergedLabs(): LabModule[] {
  const patch = readPatch();
  const deleted = new Set(patch.deletedIds.labs);
  const overrides = patch.overrides.labs;
  const baseIds = new Set(LAB_MODULES.map((l) => l.id));

  const mergedBase = LAB_MODULES.filter((l) => !deleted.has(l.id)).map((l) => {
    const ov = overrides[l.id];
    if (!ov) return l;
    return {
      ...l,
      title: ov.title,
      learningGoal: ov.summary,
      situation: ov.details || l.situation,
    };
  });

  const custom: LabModule[] = Object.values(overrides)
    .filter((entry) => !baseIds.has(entry.id) && !deleted.has(entry.id))
    .map((entry, idx) => ({
      id: entry.id,
      number: LAB_MODULES.length + idx + 1,
      title: entry.title,
      durationMinutes: 10,
      relatedTools: ['copilot-chat'],
      situation: entry.details || entry.summary,
      learningGoal: entry.summary || entry.title,
      prerequisites: ['Freigegebene Beispieldaten'],
      steps: [
        {
          id: `${entry.id}-s1`,
          title: 'Eigener Lernschritt',
          instruction: entry.details || entry.summary || 'Inhalt im Pflegebereich ergänzen.',
          simulatedAction: 'Lokal angelegtes Modul.',
          tip: 'Ergebnisse immer fachlich prüfen.',
        },
      ],
      practiceExample: entry.summary || entry.title,
      commonMistakes: ['Ungeprüfte Übernahme von KI-Ergebnissen.'],
      expectedResult: 'Praktisch erprobter Ablauf.',
      sourceIds: ['ms-learn-copilot'],
    }));

  return [...custom, ...mergedBase];
}

export function getMergedSources(): SourceEntry[] {
  const patch = readPatch();
  const deleted = new Set(patch.deletedIds.sources);
  const overrides = patch.overrides.sources;
  const baseIds = new Set(SOURCES.map((s) => s.id));

  const mergedBase = SOURCES.filter((s) => !deleted.has(s.id)).map((s) => {
    const ov = overrides[s.id];
    if (!ov) return s;
    return {
      ...s,
      title: ov.title,
      summary: ov.summary,
      publisher: ov.categoryOrRole || s.publisher,
      url: ov.urlOrRef || s.url,
    };
  });

  const custom: SourceEntry[] = Object.values(overrides)
    .filter((entry) => !baseIds.has(entry.id) && !deleted.has(entry.id))
    .map((entry) => ({
      id: entry.id,
      title: entry.title,
      publisher: entry.categoryOrRole || 'Eigene Quelle',
      url: entry.urlOrRef || 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
      sourceDate: entry.updatedAt.slice(0, 10) || '2026-12-20',
      reviewedDate: null,
      status: 'IN PRÜFUNG',
      category: 'offiziell',
      summary: entry.summary,
    }));

  return [...custom, ...mergedBase];
}

export function getMergedQuizQuestions(): QuizQuestion[] {
  const patch = readPatch();
  const deleted = new Set(patch.deletedIds.quiz);
  const overrides = patch.overrides.quiz;

  return QUIZ_QUESTIONS.filter((q) => !deleted.has(q.id)).map((q) => {
    const ov = overrides[q.id];
    if (!ov) return q;
    return {
      ...q,
      question: ov.title,
      explanation: ov.summary,
      topic: ov.categoryOrRole || q.topic,
    };
  });
}

export function getMergedProducts(): ProductInfo[] {
  const patch = readPatch();
  const deleted = new Set(patch.deletedIds.tools);
  const overrides = patch.overrides.tools;

  return PRODUCTS.filter((p) => !deleted.has(p.id)).map((p) => {
    const ov = overrides[p.id];
    if (!ov) return p;
    return {
      ...p,
      name: ov.title,
      shortDescription: ov.summary,
      statusBadge: ov.categoryOrRole || p.statusBadge,
      primaryPurpose: ov.details || p.primaryPurpose,
      officialDocUrl: ov.urlOrRef || p.officialDocUrl,
    };
  });
}
