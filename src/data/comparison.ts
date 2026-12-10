import type { ComparisonCriterion } from '../types/domain';

export const COMPARISON_CRITERIA: ComparisonCriterion[] = [
  {
    id: 'hauptzweck',
    label: 'Hauptzweck',
    category: 'Grundlagen',
    description: 'Wofür das Werkzeug im Arbeitsalltag primär gedacht ist.',
    values: {
      projects: {
        value: 'Persönliche, fortlaufende Arbeit (Chats, Aufgaben, Dateien) strukturiert bündeln.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'personal-workspace',
      },
      notebooks: {
        value: 'Quellenorientierte Wissensarbeit mit ausgewählten Dokumenten, Links und Notizen.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'source-knowledge',
      },
      workspaces: {
        value: 'Gemeinsame Team-Zusammenarbeit an Informationen, Dokumenten und KI-Ergebnissen.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'team-workspace',
      },
    },
  },
  {
    id: 'zielgruppe',
    label: 'Zielgruppe',
    category: 'Grundlagen',
    description: 'Wer typischerweise mit diesem Bereich arbeitet.',
    values: {
      projects: {
        value: 'Einzelpersonen für eigene Vorhaben und wiederkehrende Aufgaben.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'individual',
      },
      notebooks: {
        value: 'Wissensarbeitende und kleinere Gruppen (Übergang zu Workspaces).',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'knowledge-workers',
      },
      workspaces: {
        value: 'Projektteams, Abteilungen und Arbeitsgruppen.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'teams',
      },
    },
  },
  {
    id: 'persoenliche-nutzung',
    label: 'Persönliche Nutzung',
    category: 'Zusammenarbeit',
    description: 'Eignung für ruhige, private Einzelarbeit.',
    values: {
      projects: {
        value: 'Sehr hoch – standardmäßig privat für den Ersteller.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'private-first',
      },
      notebooks: {
        value: 'Hoch – private Notizbücher bleiben privat, solange sie nicht geteilt werden.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'private-optional-share',
      },
      workspaces: {
        value: 'Möglich, aber funktional auf Team-Zusammenarbeit ausgerichtet.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'team-first',
      },
    },
  },
  {
    id: 'zusammenarbeit',
    label: 'Zusammenarbeit',
    category: 'Zusammenarbeit',
    description: 'Möglichkeiten zur gemeinsamen Bearbeitung im Team.',
    values: {
      projects: {
        value: 'Begrenzt – keine gleichzeitige Team-Bearbeitung im Projektbereich.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'no-live-collab',
      },
      notebooks: {
        value: 'Freigabe möglich; Teamfunktionen gehen in Workspaces auf.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'transition-collab',
      },
      workspaces: {
        value: 'Hoch – Team-Präsenz, Aktivitätsübersicht und gemeinsames Arbeiten.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'full-team-collab',
      },
    },
  },
  {
    id: 'chats',
    label: 'Chats',
    category: 'Funktionen',
    description: 'Wie Copilot-Chats im Arbeitsbereich organisiert werden.',
    values: {
      projects: {
        value: 'Zugehörige Chats werden unter „Zuletzt“ direkt im Projekt gebündelt.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'project-chats',
      },
      notebooks: {
        value: 'Kontextbezogene Copilot-Chats auf Basis der gewählten Quellen.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'grounded-chats',
      },
      workspaces: {
        value: 'Gemeinsamer Chat-Kontext entlang des Team-Arbeitsstroms.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'shared-chats',
      },
    },
  },
  {
    id: 'aufgaben',
    label: 'Aufgaben',
    category: 'Funktionen',
    description: 'Umgang mit mehrstufigen Arbeitsschritten und Outputs.',
    values: {
      projects: {
        value: 'Unterstützt Aufgaben und liefert Ergebnisse im Bereich „Outputs“.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'project-tasks',
      },
      notebooks: {
        value: 'Fokus auf Wissenssammlung und Auswertung statt Aufgabensteuerung.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'knowledge-focus',
      },
      workspaces: {
        value: 'Strukturierung gemeinsamer Arbeitspakete, Zusammenfassungen und Seiten.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'workspace-tasks',
      },
    },
  },
  {
    id: 'dateien',
    label: 'Dateien',
    category: 'Funktionen',
    description: 'Einbindung von Word-, Excel-, PowerPoint- und PDF-Dateien.',
    values: {
      projects: {
        value: 'Referenzdateien im Projektkontext sowie erzeugte Output-Dateien.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'project-files',
      },
      notebooks: {
        value: 'Kuratierte Quellenliste (Dokumente, Links, Seiten, Transkripte).',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'curated-sources',
      },
      workspaces: {
        value: 'Geteilte Projektdateien, Copilot-Seiten und Besprechungsnotizen.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'shared-files',
      },
    },
  },
  {
    id: 'kontextverwaltung',
    label: 'Kontextverwaltung',
    category: 'Funktionen',
    description: 'Wie Copilot den fachlichen Hintergrund für Antworten nutzt.',
    values: {
      projects: {
        value: 'Dauerhafter persönlicher Projektkontext (Dateien + Chat-Verlauf).',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'persistent-personal-context',
      },
      notebooks: {
        value: 'Streng quellenorientierter Kontext aus den hinterlegten Materialien.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'source-grounded-context',
      },
      workspaces: {
        value: 'Gemeinsamer Team-Kontext aus Dateien, Seiten und Notizen.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'shared-team-context',
      },
    },
  },
  {
    id: 'projektanweisungen',
    label: 'Projektanweisungen',
    category: 'Funktionen',
    description: 'Möglichkeit, feste Regeln für Tonalität, Format oder Rolle zu hinterlegen.',
    values: {
      projects: {
        value: 'Ja – projektspezifische Anweisungen überschreiben globale Vorgaben.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'custom-instructions-yes',
      },
      notebooks: {
        value: 'Nicht verifiziert – Fokus liegt auf Quellenauswahl statt Projektanweisungen.',
        verified: 'NICHT VERIFIZIERT',
        sourceId: 'ms-support-copilot',
        diffKey: 'unverified-instructions',
      },
      workspaces: {
        value: 'Nicht verifiziert – abhängig vom jeweiligen Rollout-Stand.',
        verified: 'NICHT VERIFIZIERT',
        sourceId: 'ms-roadmap-m365',
        diffKey: 'unverified-instructions',
      },
    },
  },
  {
    id: 'cowork-unterstuetzung',
    label: 'Cowork-Unterstützung',
    category: 'Funktionen',
    description: 'Zusammenspiel mit agentenbasierten, mehrstufigen Copilot-Cowork-Aufgaben.',
    values: {
      projects: {
        value: 'Ja – Projekte bündeln Chat- und Cowork-Aufgaben in einem Bereich.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-techcommunity-copilot',
        diffKey: 'cowork-integrated',
      },
      notebooks: {
        value: 'Nicht verifiziert – keine dokumentierte direkte Cowork-Steuerung.',
        verified: 'NICHT VERIFIZIERT',
        sourceId: 'ms-support-copilot',
        diffKey: 'cowork-unverified',
      },
      workspaces: {
        value: 'In Entwicklung / Rollout-abhängig für gemeinsame Team-Workflows.',
        verified: 'IN PRÜFUNG',
        sourceId: 'ms-roadmap-m365',
        diffKey: 'cowork-rollout',
      },
    },
  },
  {
    id: 'freigaben',
    label: 'Freigaben',
    category: 'Zusammenarbeit',
    description: 'Wie Ergebnisse oder Bereiche mit Kolleginnen und Kollegen geteilt werden.',
    values: {
      projects: {
        value: 'Projekt selbst ist privat; einzelne Output-Dateien können geteilt werden.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'output-share-only',
      },
      notebooks: {
        value: 'Freigabe möglich; bestehende Freigaben bleiben bei Umstellung erhalten.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'notebook-share',
      },
      workspaces: {
        value: 'Direkte Team-Freigabe über Microsoft 365 Berechtigungen.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'team-share',
      },
    },
  },
  {
    id: 'lizenzvoraussetzungen',
    label: 'Lizenzvoraussetzungen',
    category: 'Rahmenbedingungen',
    description: 'Erforderliche Microsoft 365- und Copilot-Lizenzen.',
    values: {
      projects: {
        value: 'Qualifizierte Microsoft 365 Copilot-Lizenz erforderlich.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-learn-copilot',
        diffKey: 'm365-copilot-license',
      },
      notebooks: {
        value: 'Qualifizierte Copilot- oder Copilot-Chat-Lizenz + OneDrive/SharePoint.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-learn-copilot',
        diffKey: 'm365-copilot-license',
      },
      workspaces: {
        value: 'Qualifizierte Copilot- oder Copilot-Chat-Lizenz + SharePoint/OneDrive.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-learn-copilot',
        diffKey: 'm365-copilot-license',
      },
    },
  },
  {
    id: 'typische-anwendungsfaelle',
    label: 'Typische Anwendungsfälle',
    category: 'Grundlagen',
    description: 'Konkrete Beispiele aus dem Unternehmensalltag.',
    values: {
      projects: {
        value: 'Wöchentliches Statusreporting vorbereiten, eigenes Konzept ausarbeiten.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'usecase-personal',
      },
      notebooks: {
        value: 'Richtlinien oder Studien auswerten, Einarbeitungs-Leitfaden erstellen.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'usecase-research',
      },
      workspaces: {
        value: 'Gemeinsames Projekt-Briefing, Team-Wissensbasis, Workshop-Nachbereitung.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-support-copilot',
        diffKey: 'usecase-team',
      },
    },
  },
  {
    id: 'bekannte-einschraenkungen',
    label: 'Bekannte Einschränkungen',
    category: 'Rahmenbedingungen',
    description: 'Aktuelle Grenzen, Übergänge und unbestätigte Hinweise.',
    values: {
      projects: {
        value: 'Keine Team-Bearbeitung; unbestätigte Berichte (Dez. 2026) zu Start neuer Chats.',
        verified: 'IN PRÜFUNG',
        sourceId: 'community-projects-chat-limitation',
        diffKey: 'limitation-projects',
      },
      notebooks: {
        value: 'Produkt wird zu Workspaces weiterentwickelt; Oberfläche ändert sich je nach Tenant.',
        verified: 'BESTÄTIGT',
        sourceId: 'ms-roadmap-m365',
        diffKey: 'limitation-notebooks',
      },
      workspaces: {
        value: 'Einzelne Team-Features abhängig vom Tenant-Rollout.',
        verified: 'IN PRÜFUNG',
        sourceId: 'ms-roadmap-m365',
        diffKey: 'limitation-workspaces',
      },
    },
  },
];
