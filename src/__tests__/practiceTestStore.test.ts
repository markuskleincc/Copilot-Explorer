import { describe, expect, it } from 'vitest';
import {
  LocalStoragePracticeExperimentStore,
  deriveExperimentStatus,
  isValidPracticeExperiment,
  parseMinutes,
  type PracticeExperiment,
} from '../logic/practiceTestStore';

function createMemoryStorage(): Storage {
  const data = new Map<string, string>();
  return {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    getItem: (key) => data.get(key) ?? null,
    key: (index) => Array.from(data.keys())[index] ?? null,
    removeItem: (key) => {
      data.delete(key);
    },
    setItem: (key, value) => {
      data.set(key, value);
    },
  };
}

function createRecord(
  overrides: Partial<PracticeExperiment> = {}
): PracticeExperiment {
  return {
    recipeId: 'recipe-a',
    recordedAt: '2026-12-16T07:00:00.000Z',
    dataClass: 'test',
    beforeMinutes: 30,
    afterMinutes: 10,
    criterionMet: true,
    verificationDone: true,
    followUpDone: true,
    status: 'proven',
    ...overrides,
  };
}

describe('practiceTestStore', () => {
  it('gilt nur mit erfülltem Kriterium, Prüfschritt und Folgeaktion als belegt', () => {
    expect(
      deriveExperimentStatus({
        criterionMet: true,
        verificationDone: true,
        followUpDone: true,
      })
    ).toBe('proven');

    expect(
      deriveExperimentStatus({
        criterionMet: true,
        verificationDone: true,
        followUpDone: false,
      })
    ).toBe('needs-work');

    expect(
      deriveExperimentStatus({
        criterionMet: false,
        verificationDone: true,
        followUpDone: true,
      })
    ).toBe('needs-work');
  });

  it('parst Minutenangaben tolerant und verwirft Ungültiges', () => {
    expect(parseMinutes('')).toBeNull();
    expect(parseMinutes('   ')).toBeNull();
    expect(parseMinutes('12')).toBe(12);
    expect(parseMinutes('12,5')).toBe(12.5);
    expect(parseMinutes('0')).toBe(0);
    expect(parseMinutes('-3')).toBeNull();
    expect(parseMinutes('abc')).toBeNull();
  });

  it('speichert, überschreibt und entfernt Protokolle pro Rezept', () => {
    const storage = createMemoryStorage();
    const store = new LocalStoragePracticeExperimentStore('test-key', storage);

    const first = store.save(createRecord());
    expect(first['recipe-a']?.status).toBe('proven');

    const second = store.save(
      createRecord({ status: 'needs-work', followUpDone: false })
    );
    expect(Object.keys(second)).toHaveLength(1);
    expect(second['recipe-a']?.followUpDone).toBe(false);

    store.save(createRecord({ recipeId: 'recipe-b' }));
    expect(Object.keys(store.readAll()).sort()).toEqual(['recipe-a', 'recipe-b']);

    const removed = store.remove('recipe-a');
    expect(Object.keys(removed)).toEqual(['recipe-b']);
    expect(Object.keys(store.readAll())).toEqual(['recipe-b']);
  });

  it('fällt bei beschädigten oder fremden Daten sicher auf leer zurück', () => {
    const storage = createMemoryStorage();
    const store = new LocalStoragePracticeExperimentStore('test-key', storage);

    storage.setItem('test-key', '{kein json');
    expect(store.readAll()).toEqual({});

    storage.setItem(
      'test-key',
      JSON.stringify({
        'recipe-a': { recipeId: 'recipe-a', status: 'proven' },
        'recipe-b': createRecord({ recipeId: 'recipe-b' }),
      })
    );
    expect(Object.keys(store.readAll())).toEqual(['recipe-b']);
  });

  it('akzeptiert nur vollständige Protokolle mit erlaubter Datenklasse', () => {
    expect(isValidPracticeExperiment(createRecord())).toBe(true);
    expect(
      isValidPracticeExperiment(createRecord({ dataClass: 'restricted' as never }))
    ).toBe(false);
    expect(
      isValidPracticeExperiment(createRecord({ beforeMinutes: -1 }))
    ).toBe(false);
    expect(
      isValidPracticeExperiment(
        createRecord({ status: 'irgendwas' as never })
      )
    ).toBe(false);
    expect(
      isValidPracticeExperiment(createRecord({ status: 'needs-work' }))
    ).toBe(false);
    expect(isValidPracticeExperiment(null)).toBe(false);
  });
});
