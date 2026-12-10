import type { VersionMetadata } from '../types/domain';

export const VERSION_METADATA: VersionMetadata = {
  version: '1.0',
  baselineDate: '2026-12-10',
  releaseDate: '2026-12-10',
  lastReviewedDate: null,
  nextReviewDate: '2027-01-10',
  statusLabel: 'Erstfassung / fachliche Freigabe ausstehend',
  responsibleRole: 'Digital Fitness Arena – Redaktion Microsoft 365',
  changelog: [
    'Version 1.0 (Ausgangsstand 10.12.2026): Erstveröffentlichung des COPILOT EXPLORER mit Werkzeugfinder, dynamischem Funktionsvergleich, Praxislabor (5 Module), Wissenscheck (12 Fragen) und Quellenverwaltung.',
    'Hinweis zur Aktualität: Der 10.12.2026 markiert den fachlichen Ausgangsstand der Erstfassung. Eine formale fachliche Freigabeprüfung steht noch aus.',
  ],
  sourceIds: [
    'ms-learn-copilot',
    'ms-support-copilot',
    'ms-roadmap-m365',
    'ms-techcommunity-copilot',
  ],
};
