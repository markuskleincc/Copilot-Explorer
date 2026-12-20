export type EditorialArea = 'recipes' | 'labs' | 'tools' | 'quiz' | 'sources';

export interface EditorialDraftItem {
  id: string;
  area: EditorialArea;
  title: string;
  summary: string;
  categoryOrRole: string;
  urlOrRef?: string;
  details?: string;
  status: 'Entwurf' | 'Prüfbedarf' | 'Freigegeben (lokal)';
  updatedAt: string;
}

export const EDITORIAL_STORAGE_KEY = 'copilot-explorer:editorial-drafts:v1';

export const EDITORIAL_AREA_LABELS: Record<EditorialArea, string> = {
  recipes: 'Rezepte',
  labs: 'Lernmodule',
  tools: 'Werkzeuge',
  quiz: 'Quizfragen',
  sources: 'Quellen & Learn',
};

function canUseStorage(): boolean {
  try {
    return typeof window !== 'undefined' && Boolean(window.localStorage);
  } catch {
    return false;
  }
}

export function isValidDraftItem(candidate: unknown): candidate is EditorialDraftItem {
  if (!candidate || typeof candidate !== 'object') return false;
  const item = candidate as Partial<EditorialDraftItem>;
  return (
    typeof item.id === 'string' &&
    item.id.trim().length > 0 &&
    (item.area === 'recipes' ||
      item.area === 'labs' ||
      item.area === 'tools' ||
      item.area === 'quiz' ||
      item.area === 'sources') &&
    typeof item.title === 'string' &&
    item.title.trim().length > 0 &&
    typeof item.summary === 'string' &&
    typeof item.categoryOrRole === 'string' &&
    (item.status === 'Entwurf' ||
      item.status === 'Prüfbedarf' ||
      item.status === 'Freigegeben (lokal)') &&
    typeof item.updatedAt === 'string'
  );
}

export const editorialStore = {
  readAll(): EditorialDraftItem[] {
    if (!canUseStorage()) return [];
    try {
      const raw = window.localStorage.getItem(EDITORIAL_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(isValidDraftItem);
    } catch {
      return [];
    }
  },

  writeAll(items: EditorialDraftItem[]): void {
    if (!canUseStorage()) return;
    try {
      window.localStorage.setItem(EDITORIAL_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Speicherlimit oder blockierter Zugriff – im Prototyp still ignorieren
    }
  },

  upsert(item: EditorialDraftItem): EditorialDraftItem[] {
    const existing = this.readAll();
    const index = existing.findIndex((entry) => entry.id === item.id);
    const next =
      index >= 0
        ? existing.map((entry) => (entry.id === item.id ? item : entry))
        : [item, ...existing];
    this.writeAll(next);
    return next;
  },

  remove(id: string): EditorialDraftItem[] {
    const next = this.readAll().filter((entry) => entry.id !== id);
    this.writeAll(next);
    return next;
  },

  clear(): EditorialDraftItem[] {
    this.writeAll([]);
    return [];
  },

  importFromJson(rawJson: string): EditorialDraftItem[] {
    const parsed = JSON.parse(rawJson);
    if (!Array.isArray(parsed)) {
      throw new Error('JSON muss eine Liste von Einträgen sein.');
    }
    const valid = parsed.filter(isValidDraftItem);
    if (valid.length === 0 && parsed.length > 0) {
      throw new Error('Keine gültigen Einträge im JSON gefunden.');
    }
    this.writeAll(valid);
    return valid;
  },
};

export function createDraftId(area: EditorialArea): string {
  const prefix = area.slice(0, 3).toUpperCase();
  return `DRAFT-${prefix}-${Date.now().toString(36).toUpperCase()}`;
}
