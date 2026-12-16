import type { SourceEntry } from '../types/domain';

export const SOURCES: SourceEntry[] = [
  {
    id: 'ms-learn-copilot',
    title: 'Microsoft 365 Copilot – Offizielle Dokumentation',
    publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
    sourceDate: '2026-12-10',
    reviewedDate: null,
    status: 'BESTÄTIGT',
    category: 'offiziell',
    summary:
      'Zentrale technische Dokumentation zu Microsoft 365 Copilot, Architektur, Lizenzierung, Sicherheit und Governance.',
  },
  {
    id: 'ms-support-copilot',
    title: 'Microsoft Support – Copilot-Projekte, Notizbücher & Workspaces',
    publisher: 'Microsoft Support',
    url: 'https://support.microsoft.com/de-de/copilot',
    sourceDate: '2026-12-10',
    reviewedDate: null,
    status: 'BESTÄTIGT',
    category: 'offiziell',
    summary:
      'Anwenderdokumentation zu Copilot-Projekten (persönliche Organisation von Chats, Aufgaben, Referenzdateien) sowie zur Weiterentwicklung von Copilot-Notizbüchern zu Copilot Workspaces.',
  },
  {
    id: 'ms-roadmap-m365',
    title: 'Microsoft 365 Roadmap – Copilot-Rollout & Weiterentwicklung',
    publisher: 'Microsoft 365 Roadmap',
    url: 'https://www.microsoft.com/de-de/microsoft-365/roadmap',
    sourceDate: '2026-12-10',
    reviewedDate: null,
    status: 'IN PRÜFUNG',
    category: 'rollout',
    summary:
      'Offizielle Übersicht über geplante, im Rollout befindliche und eingeführte Funktionen in Microsoft 365 Copilot, einschließlich der schrittweisen Umstellung von Notizbüchern auf Workspaces.',
  },
  {
    id: 'ms-techcommunity-copilot',
    title: 'Microsoft Tech Community – Microsoft 365 Copilot & Cowork',
    publisher: 'Microsoft Tech Community',
    url: 'https://techcommunity.microsoft.com/category/microsoft365copilot',
    sourceDate: '2026-12-10',
    reviewedDate: null,
    status: 'BESTÄTIGT',
    category: 'offiziell',
    summary:
      'Produktankündigungen und Praxisbeiträge zu Copilot Workspaces, Team-Zusammenarbeit und agentenbasierten Funktionen wie Copilot Cowork.',
  },
  {
    id: 'community-projects-chat-limitation',
    title: 'Nutzerberichte zu Einschränkungen beim Start neuer Chats in Copilot-Projekten',
    publisher: 'Community-Beobachtung (Dezember 2026)',
    url: 'https://techcommunity.microsoft.com/category/microsoft365copilot',
    sourceDate: '2026-12-10',
    reviewedDate: null,
    status: 'NICHT VERIFIZIERT',
    category: 'nutzerbericht',
    summary:
      'Im Dezember 2026 vereinzelt gemeldete Einschränkung beim Start neuer Chats innerhalb von Copilot-Projekten. Ohne offizielle Microsoft-Bestätigung nicht als allgemeiner Softwarefehler eingestuft.',
  },
  {
    id: 'pnp-copilot-prompts',
    title: 'Microsoft 365 & Power Platform Community – Copilot Prompts Gallery',
    publisher: 'Microsoft 365 & Power Platform Community (PnP)',
    url: 'https://pnp.github.io/copilot-prompts/',
    sourceDate: '2026-12-10',
    reviewedDate: null,
    status: 'BESTÄTIGT',
    category: 'offiziell',
    summary:
      'Offene Community-Sammlung mit praxiserprobten Prompt Samples, Agent Instructions und wiederverwendbaren Skills für Microsoft 365 Copilot.',
  },
  {
    id: 'ms-learn-training-catalog',
    title: 'Microsoft Learn – Kostenlose Schulungen zu Microsoft Copilot',
    publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/de-de/training/browse/?products=ms-copilot',
    sourceDate: '2026-12-10',
    reviewedDate: null,
    status: 'BESTÄTIGT',
    category: 'offiziell',
    summary:
      'Offizieller, kostenloser Trainingskatalog von Microsoft mit Lernpfaden, Kursen und Modulen für Einsteiger bis Fortgeschrittene.',
  },
  {
    id: 'github-copilot-docs',
    title: 'GitHub Copilot – Dokumentation',
    publisher: 'GitHub',
    url: 'https://docs.github.com/de/copilot',
    sourceDate: '2026-12-16',
    reviewedDate: null,
    status: 'BESTÄTIGT',
    category: 'offiziell',
    summary:
      'Offizielle Dokumentation zu GitHub Copilot, Code-Vervollständigung, Chat, Pull-Request-Reviews und Governance.',
  },
];

export const SOURCE_MAP: Record<string, SourceEntry> = Object.fromEntries(
  SOURCES.map((source) => [source.id, source])
);
