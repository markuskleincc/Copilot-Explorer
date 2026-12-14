// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { KNOWLEDGE_MODULES } from '../data/knowledgeLibrary';
import {
  createEmptyKnowledgeModule,
  KNOWLEDGE_STORAGE_KEY,
  LocalStorageKnowledgeStore,
} from '../logic/knowledgeStore';

function createMemoryStorage(): Storage {
  const data = new Map<string, string>();
  return {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    getItem: (key: string) => data.get(key) ?? null,
    key: (index: number) => Array.from(data.keys())[index] ?? null,
    removeItem: (key: string) => {
      data.delete(key);
    },
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
  };
}

describe('LocalStorageKnowledgeStore', () => {
  let store: LocalStorageKnowledgeStore;

  beforeEach(() => {
    store = new LocalStorageKnowledgeStore(
      KNOWLEDGE_STORAGE_KEY,
      createMemoryStorage()
    );
  });

  it('lädt initial die eingebauten Standard-Module', async () => {
    const modules = await store.list();
    expect(modules.length).toBe(KNOWLEDGE_MODULES.length);
    expect(store.hasCustomOverrides()).toBe(false);
  });

  it('legt ein neues Modul an, aktualisiert es und löscht es wieder', async () => {
    const draft = createEmptyKnowledgeModule(KNOWLEDGE_MODULES);
    draft.title = 'Neues Testmodul';
    draft.learningObjective = 'Testziel';
    draft.explanation = 'Testerklärung';

    const afterCreate = await store.create(draft);
    expect(afterCreate.some((m) => m.id === draft.id)).toBe(true);
    expect(store.hasCustomOverrides()).toBe(true);

    const afterUpdate = await store.update(draft.id, {
      ...draft,
      title: 'Aktualisierter Titel',
    });
    expect(afterUpdate.find((m) => m.id === draft.id)?.title).toBe(
      'Aktualisierter Titel'
    );

    const afterDelete = await store.remove(draft.id);
    expect(afterDelete.some((m) => m.id === draft.id)).toBe(false);
  });

  it('verhindert doppelte Modul-IDs beim Anlegen', async () => {
    const duplicate = {
      ...createEmptyKnowledgeModule(KNOWLEDGE_MODULES),
      id: KNOWLEDGE_MODULES[0].id,
      title: 'Duplikat',
      learningObjective: 'Ziel',
      explanation: 'Erklärung',
    };
    await expect(store.create(duplicate)).rejects.toThrow(/existiert bereits/);
  });

  it('setzt alle lokalen Änderungen auf den Standard zurück', async () => {
    const draft = createEmptyKnowledgeModule(KNOWLEDGE_MODULES);
    draft.title = 'Temporär';
    draft.learningObjective = 'Ziel';
    draft.explanation = 'Erklärung';
    await store.create(draft);

    const resetList = await store.reset();
    expect(resetList.length).toBe(KNOWLEDGE_MODULES.length);
    expect(store.hasCustomOverrides()).toBe(false);
  });
});
