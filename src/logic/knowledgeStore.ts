import { KNOWLEDGE_MODULES } from '../data/knowledgeLibrary';
import type { KnowledgeModule } from '../types/domain';

export const KNOWLEDGE_STORAGE_KEY = 'copilot-explorer:knowledge-modules:v1';

/**
 * Einheitliches Repository-Interface für die Wissensbibliothek.
 * Ermöglicht den späteren Austausch von `LocalStorageKnowledgeStore` (Demo)
 * gegen einen `SharePointGraphKnowledgeStore` (Produktiv mit M365-Auth),
 * ohne die UI-Komponenten anzupassen.
 */
export interface KnowledgeStore {
  list(): Promise<KnowledgeModule[]>;
  create(module: KnowledgeModule): Promise<KnowledgeModule[]>;
  update(originalId: string, updated: KnowledgeModule): Promise<KnowledgeModule[]>;
  remove(id: string): Promise<KnowledgeModule[]>;
  reset(): Promise<KnowledgeModule[]>;
  importAll(modules: KnowledgeModule[]): Promise<KnowledgeModule[]>;
}

function cloneModules(modules: KnowledgeModule[]): KnowledgeModule[] {
  return JSON.parse(JSON.stringify(modules)) as KnowledgeModule[];
}

export function isValidKnowledgeModule(candidate: unknown): candidate is KnowledgeModule {
  if (!candidate || typeof candidate !== 'object') return false;
  const mod = candidate as Partial<KnowledgeModule>;
  return (
    typeof mod.id === 'string' &&
    mod.id.trim().length > 0 &&
    typeof mod.title === 'string' &&
    mod.title.trim().length > 0 &&
    typeof mod.category === 'string' &&
    mod.category.trim().length > 0 &&
    (mod.level === 'Einsteiger' ||
      mod.level === 'Fortgeschritten' ||
      mod.level === 'Experte') &&
    typeof mod.estimatedMinutes === 'number' &&
    Number.isFinite(mod.estimatedMinutes) &&
    typeof mod.learningObjective === 'string' &&
    typeof mod.explanation === 'string' &&
    Array.isArray(mod.keyTakeaways) &&
    Boolean(mod.practicalExample) &&
    Boolean(mod.exercise) &&
    Array.isArray(mod.knowledgeQuestions) &&
    Array.isArray(mod.commonErrors) &&
    Array.isArray(mod.limitations) &&
    Array.isArray(mod.publicLearningResources)
  );
}

export function generateNextModuleId(existing: KnowledgeModule[]): string {
  const numericIds = existing
    .map((m) => {
      const match = /^KIKA-(\d+)$/i.exec(m.id.trim());
      return match ? Number.parseInt(match[1], 10) : 0;
    })
    .filter((n) => n > 0);
  const maxId = numericIds.length > 0 ? Math.max(...numericIds) : 0;
  return `KIKA-${String(maxId + 1).padStart(3, '0')}`;
}

export function createEmptyKnowledgeModule(
  existing: KnowledgeModule[]
): KnowledgeModule {
  return {
    id: generateNextModuleId(existing),
    title: '',
    category: existing[0]?.category ?? 'Grundlagen und Prompting',
    level: 'Einsteiger',
    estimatedMinutes: 10,
    learningObjective: '',
    explanation: '',
    keyTakeaways: [''],
    practicalExample: {
      title: '',
      origin: 'didactic_new',
      description: '',
      workflow: [''],
      learningValue: '',
    },
    exercise: {
      title: '',
      origin: 'didactic_new',
      instructions: [''],
      examplePrompt: '',
      expectedResult: '',
    },
    knowledgeQuestions: [],
    commonErrors: [],
    limitations: [],
    publicLearningResources: [],
    reviewStatusLabel: 'Entwurf (Lokal)',
    reviewNotes: 'Über den Demo-Redaktionsmodus erstellt.',
  };
}

export class LocalStorageKnowledgeStore implements KnowledgeStore {
  private readonly storageKey: string;
  private readonly storage?: Storage;

  constructor(storageKey = KNOWLEDGE_STORAGE_KEY, storage?: Storage) {
    this.storageKey = storageKey;
    this.storage = storage;
  }

  private getStorage(): Storage | undefined {
    if (this.storage) return this.storage;
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
    return undefined;
  }

  /**
   * Synchrones Lesen für die initiale React-State-Initialisierung ohne Flackern.
   */
  readSync(): KnowledgeModule[] {
    const store = this.getStorage();
    if (!store) {
      return cloneModules(KNOWLEDGE_MODULES);
    }
    try {
      const raw = store.getItem(this.storageKey);
      if (!raw) {
        return cloneModules(KNOWLEDGE_MODULES);
      }
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed) || !parsed.every(isValidKnowledgeModule)) {
        return cloneModules(KNOWLEDGE_MODULES);
      }
      return parsed;
    } catch {
      return cloneModules(KNOWLEDGE_MODULES);
    }
  }

  hasCustomOverrides(): boolean {
    const store = this.getStorage();
    if (!store) {
      return false;
    }
    try {
      return store.getItem(this.storageKey) !== null;
    } catch {
      return false;
    }
  }

  private writeSync(modules: KnowledgeModule[]): KnowledgeModule[] {
    const cloned = cloneModules(modules);
    const store = this.getStorage();
    if (store) {
      store.setItem(this.storageKey, JSON.stringify(cloned));
    }
    return cloned;
  }

  async list(): Promise<KnowledgeModule[]> {
    return this.readSync();
  }

  async create(module: KnowledgeModule): Promise<KnowledgeModule[]> {
    const current = this.readSync();
    const normalizedId = module.id.trim();
    if (!normalizedId) {
      throw new Error('Bitte eine eindeutige Modul-ID angeben.');
    }
    if (current.some((m) => m.id.toLowerCase() === normalizedId.toLowerCase())) {
      throw new Error(`Die Modul-ID "${normalizedId}" existiert bereits.`);
    }
    const next = [...current, { ...module, id: normalizedId }];
    return this.writeSync(next);
  }

  async update(
    originalId: string,
    updated: KnowledgeModule
  ): Promise<KnowledgeModule[]> {
    const current = this.readSync();
    const normalizedId = updated.id.trim();
    if (!normalizedId) {
      throw new Error('Bitte eine eindeutige Modul-ID angeben.');
    }
    const index = current.findIndex((m) => m.id === originalId);
    if (index === -1) {
      throw new Error(`Das Modul "${originalId}" wurde nicht gefunden.`);
    }
    const duplicate = current.some(
      (m, idx) =>
        idx !== index && m.id.toLowerCase() === normalizedId.toLowerCase()
    );
    if (duplicate) {
      throw new Error(`Die Modul-ID "${normalizedId}" wird bereits verwendet.`);
    }
    const next = current.map((m, idx) =>
      idx === index ? { ...updated, id: normalizedId } : m
    );
    return this.writeSync(next);
  }

  async remove(id: string): Promise<KnowledgeModule[]> {
    const current = this.readSync();
    const next = current.filter((m) => m.id !== id);
    return this.writeSync(next);
  }

  async reset(): Promise<KnowledgeModule[]> {
    const store = this.getStorage();
    if (store) {
      store.removeItem(this.storageKey);
    }
    return cloneModules(KNOWLEDGE_MODULES);
  }

  async importAll(modules: KnowledgeModule[]): Promise<KnowledgeModule[]> {
    if (!Array.isArray(modules) || !modules.every(isValidKnowledgeModule)) {
      throw new Error(
        'Die importierte Datei enthält kein gültiges Wissensmodul-Format.'
      );
    }
    const seen = new Set<string>();
    for (const mod of modules) {
      const key = mod.id.trim().toLowerCase();
      if (seen.has(key)) {
        throw new Error(`Doppelte Modul-ID im Import gefunden: "${mod.id}".`);
      }
      seen.add(key);
    }
    return this.writeSync(modules);
  }
}

export const knowledgeStore = new LocalStorageKnowledgeStore();
