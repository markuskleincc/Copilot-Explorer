import { describe, expect, it } from 'vitest';
import { VERSION_METADATA } from '../data/version';
import { evaluateFreshness, formatGermanDate } from '../logic/freshnessEngine';

describe('freshnessEngine', () => {
  it('meldet UNVERIFIED wenn kein fachliches Prüfdatum vorliegt', () => {
    const res = evaluateFreshness(VERSION_METADATA, new Date('2026-12-10T12:00:00Z'));
    expect(res.level).toBe('UNVERIFIED');
    expect(res.headline).toBe('Nicht fachlich geprüft');
  });

  it('meldet GREEN wenn geprüft und Review > 14 Tage entfernt', () => {
    const res = evaluateFreshness(
      { ...VERSION_METADATA, lastReviewedDate: '2026-12-10', nextReviewDate: '2027-01-10' },
      new Date('2026-12-15T12:00:00Z')
    );
    expect(res.level).toBe('GREEN');
  });

  it('meldet YELLOW innerhalb von 14 Tagen vor Review', () => {
    const res = evaluateFreshness(
      { ...VERSION_METADATA, lastReviewedDate: '2026-12-10', nextReviewDate: '2027-01-10' },
      new Date('2027-01-05T12:00:00Z')
    );
    expect(res.level).toBe('YELLOW');
  });

  it('meldet RED wenn Review überfällig', () => {
    const res = evaluateFreshness(
      { ...VERSION_METADATA, lastReviewedDate: '2026-12-10', nextReviewDate: '2027-01-10' },
      new Date('2027-01-15T12:00:00Z')
    );
    expect(res.level).toBe('RED');
  });

  it('formatiert ISO-Daten ins deutsche Format', () => {
    expect(formatGermanDate('2026-12-10')).toBe('10.12.2026');
    expect(formatGermanDate(null)).toBe('Nicht hinterlegt');
  });
});
