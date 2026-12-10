import type { FreshnessEvaluation, VersionMetadata } from '../types/domain';

const MS_PER_DAY = 1000 * 60 * 60 * 24;

function parseIsoDate(value: string | null | undefined): Date | null {
  if (!value) {
    return null;
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) {
    return null;
  }
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return date;
}

export function formatGermanDate(isoDate: string | null | undefined): string {
  const parsed = parseIsoDate(isoDate);
  if (!parsed) {
    return 'Nicht hinterlegt';
  }
  const day = String(parsed.getUTCDate()).padStart(2, '0');
  const month = String(parsed.getUTCMonth() + 1).padStart(2, '0');
  const year = parsed.getUTCFullYear();
  return `${day}.${month}.${year}`;
}

export function evaluateFreshness(
  metadata: VersionMetadata,
  referenceDate: Date = new Date()
): FreshnessEvaluation {
  const reviewed = parseIsoDate(metadata.lastReviewedDate);
  const nextReview = parseIsoDate(metadata.nextReviewDate);

  const refUtc = new Date(
    Date.UTC(
      referenceDate.getUTCFullYear(),
      referenceDate.getUTCMonth(),
      referenceDate.getUTCDate()
    )
  );

  const daysUntilReview = nextReview
    ? Math.round((nextReview.getTime() - refUtc.getTime()) / MS_PER_DAY)
    : null;

  if (!reviewed) {
    return {
      level: 'UNVERIFIED',
      headline: 'Nicht fachlich geprüft',
      description:
        'Es liegt noch kein bestätigtes fachliches Prüfdatum vor. Der angezeigte Stand ist der Ausgangsstand der Erstfassung.',
      daysUntilReview,
    };
  }

  if (!nextReview || daysUntilReview === null) {
    return {
      level: 'YELLOW',
      headline: 'Review steht bevor',
      description:
        'Fachliche Prüfung liegt vor, jedoch fehlt ein gültiges Datum für die nächste geplante Prüfung.',
      daysUntilReview: null,
    };
  }

  if (daysUntilReview < 0) {
    return {
      level: 'RED',
      headline: 'Review überfällig',
      description: `Die geplante fachliche Prüfung ist seit ${Math.abs(daysUntilReview)} Tag(en) überfällig.`,
      daysUntilReview,
    };
  }

  if (daysUntilReview <= 14) {
    return {
      level: 'YELLOW',
      headline: 'Review steht bevor',
      description: `Die nächste fachliche Prüfung ist in ${daysUntilReview} Tag(en) fällig.`,
      daysUntilReview,
    };
  }

  return {
    level: 'GREEN',
    headline: 'Fachlich geprüft und Review nicht überfällig',
    description: `Nächste geplante Prüfung in ${daysUntilReview} Tag(en).`,
    daysUntilReview,
  };
}
