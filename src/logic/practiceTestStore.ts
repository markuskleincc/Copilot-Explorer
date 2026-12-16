export const PRACTICE_TEST_STORAGE_KEY = 'copilot-explorer:practice-experiments:v1';

/**
 * Datenklassen für den Datencheck vor dem Prompt.
 * 'restricted' wird bewusst nie gespeichert: Der Prompt bleibt dann gesperrt.
 */
export type ExperimentDataClass = 'test' | 'internal';
export type DataClassChoice = ExperimentDataClass | 'restricted';
export type ExperimentStatus = 'proven' | 'needs-work';

export interface PracticeExperiment {
  recipeId: string;
  recordedAt: string;
  dataClass: ExperimentDataClass;
  beforeMinutes: number | null;
  afterMinutes: number | null;
  criterionMet: boolean;
  verificationDone: boolean;
  followUpDone: boolean;
  status: ExperimentStatus;
}

export type ExperimentChecks = Pick<
  PracticeExperiment,
  'criterionMet' | 'verificationDone' | 'followUpDone'
>;

/**
 * Ein Praxistest gilt nur dann als belegt, wenn Erfolgskriterium,
 * Prüfschritt und Folgeaktion nachweislich erledigt wurden.
 */
export function deriveExperimentStatus(checks: ExperimentChecks): ExperimentStatus {
  return checks.criterionMet && checks.verificationDone && checks.followUpDone
    ? 'proven'
    : 'needs-work';
}

/**
 * Parst Minutenangaben aus einem Eingabefeld. Ungültige oder negative
 * Eingaben werden als "nicht gemessen" (null) behandelt.
 */
export function parseMinutes(input: string): number | null {
  const normalized = input.trim().replace(',', '.');
  if (normalized === '') {
    return null;
  }
  const value = Number(normalized);
  if (!Number.isFinite(value) || value < 0) {
    return null;
  }
  return value;
}

function isValidOptionalMinutes(value: unknown): value is number | null {
  return (
    value === null ||
    (typeof value === 'number' && Number.isFinite(value) && value >= 0)
  );
}

export function isValidPracticeExperiment(
  candidate: unknown
): candidate is PracticeExperiment {
  if (!candidate || typeof candidate !== 'object') {
    return false;
  }
  const entry = candidate as Partial<PracticeExperiment>;
  const structureIsValid =
    typeof entry.recipeId === 'string' &&
    entry.recipeId.length > 0 &&
    typeof entry.recordedAt === 'string' &&
    entry.recordedAt.length > 0 &&
    (entry.dataClass === 'test' || entry.dataClass === 'internal') &&
    isValidOptionalMinutes(entry.beforeMinutes) &&
    isValidOptionalMinutes(entry.afterMinutes) &&
    typeof entry.criterionMet === 'boolean' &&
    typeof entry.verificationDone === 'boolean' &&
    typeof entry.followUpDone === 'boolean' &&
    (entry.status === 'proven' || entry.status === 'needs-work');

  if (!structureIsValid) {
    return false;
  }

  return (
    entry.status ===
    deriveExperimentStatus({
      criterionMet: entry.criterionMet as boolean,
      verificationDone: entry.verificationDone as boolean,
      followUpDone: entry.followUpDone as boolean,
    })
  );
}

/**
 * Speichert Prüfprotokolle ausschließlich lokal im Browser.
 * Bewusst ohne Prompt-Text, ohne Freitext und ohne personenbezogene Angaben.
 */
export class LocalStoragePracticeExperimentStore {
  constructor(
    private readonly storageKey: string = PRACTICE_TEST_STORAGE_KEY,
    private readonly storage?: Storage
  ) {}

  private getStorage(): Storage | undefined {
    if (this.storage) {
      return this.storage;
    }
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
    return undefined;
  }

  readAll(): Record<string, PracticeExperiment> {
    const store = this.getStorage();
    if (!store) {
      return {};
    }
    try {
      const raw = store.getItem(this.storageKey);
      if (!raw) {
        return {};
      }
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return {};
      }
      const result: Record<string, PracticeExperiment> = {};
      for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
        if (isValidPracticeExperiment(value) && value.recipeId === key) {
          result[key] = value;
        }
      }
      return result;
    } catch {
      return {};
    }
  }

  save(record: PracticeExperiment): Record<string, PracticeExperiment> {
    const all = this.readAll();
    all[record.recipeId] = record;
    this.write(all);
    return all;
  }

  remove(recipeId: string): Record<string, PracticeExperiment> {
    const all = this.readAll();
    if (!(recipeId in all)) {
      return all;
    }
    delete all[recipeId];
    this.write(all);
    return all;
  }

  private write(all: Record<string, PracticeExperiment>): void {
    const store = this.getStorage();
    if (!store) {
      return;
    }
    try {
      store.setItem(this.storageKey, JSON.stringify(all));
    } catch {
      // Speicher voll oder vom Browser blockiert: UI bleibt funktionsfähig.
    }
  }
}

export const practiceExperimentStore = new LocalStoragePracticeExperimentStore();
