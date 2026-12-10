import type {
  FinderAnswers,
  FinderOption,
  FinderRecommendation,
  PrimaryGoal,
  SharingIntent,
  WorkMode,
} from '../types/domain';

export const WORK_MODE_OPTIONS: FinderOption<WorkMode>[] = [
  {
    value: 'solo',
    label: 'Ich arbeite hauptsächlich allein.',
    description: 'Fokus auf persönliche Produktivität, eigene Entwürfe und ruhige Einzelarbeit.',
  },
  {
    value: 'team',
    label: 'Ich arbeite gemeinsam mit Kollegen.',
    description: 'Geteilte Dokumente, abgestimmte Ergebnisse und laufende Zusammenarbeit im Team.',
  },
  {
    value: 'hybrid',
    label: 'Ich beginne allein und teile später Ergebnisse.',
    description: 'Erst in Ruhe vordenken und strukturieren, danach geordnet ans Team übergeben.',
  },
];

export const PRIMARY_GOAL_OPTIONS: FinderOption<PrimaryGoal>[] = [
  {
    value: 'organize_chats',
    label: 'Chats und Aufgaben organisieren.',
    description: 'Zusammengehörige Prompts, Rückfragen und Arbeitsergebnisse dauerhaft bündeln.',
  },
  {
    value: 'analyze_docs',
    label: 'Informationen und Dokumente analysieren.',
    description: 'Ausgewählte Dateien, Richtlinien oder Berichte gezielt auswerten.',
  },
  {
    value: 'coedit_docs',
    label: 'Gemeinsam Dokumente bearbeiten.',
    description: 'Im Team an Konzepten, Seiten und Besprechungsnotizen arbeiten.',
  },
  {
    value: 'develop_concept',
    label: 'Ein Konzept oder einen KI-Agenten entwickeln.',
    description: 'Strukturierte Ausarbeitung mit festen Vorgaben und mehrstufigen Schritten.',
  },
  {
    value: 'collect_knowledge',
    label: 'Wissen langfristig sammeln.',
    description: 'Kuratierte Quellen, Links und Erkenntnisse für spätere Nutzung festhalten.',
  },
  {
    value: 'recurring_tasks',
    label: 'Wiederkehrende Aufgaben strukturieren.',
    description: 'Regelmäßige Berichte, Routinen oder Checklisten effizient wiederholen.',
  },
];

export const SHARING_INTENT_OPTIONS: FinderOption<SharingIntent>[] = [
  {
    value: 'stay_private',
    label: 'Die Ergebnisse sollen dauerhaft privat bleiben.',
    description: 'Nur für mich sichtbar; maximal fertige Einzeldateien werden weitergegeben.',
  },
  {
    value: 'share_later',
    label: 'Ich möchte die Ergebnisse später gezielt übergeben.',
    description: 'Erst privat ausarbeiten, danach in einen Team-Bereich überführen.',
  },
  {
    value: 'team_collab',
    label: 'Kolleginnen und Kollegen sollen direkt mitarbeiten können.',
    description: 'Gemeinsamer Zugriff auf Quellen, Notizen und laufende Ergebnisse.',
  },
];

/**
 * Prüft deterministisch, ob Frage 3 für die gewählte Kombination aus Frage 1 und 2
 * entscheidungsrelevant ist.
 */
export function needsSharingQuestion(answers: FinderAnswers): boolean {
  const { workMode, primaryGoal } = answers;
  if (!workMode || !primaryGoal) {
    return false;
  }

  if (workMode === 'solo') {
    return (
      primaryGoal === 'analyze_docs' ||
      primaryGoal === 'collect_knowledge' ||
      primaryGoal === 'develop_concept'
    );
  }

  if (workMode === 'hybrid') {
    return primaryGoal === 'analyze_docs' || primaryGoal === 'collect_knowledge';
  }

  return false;
}

export function getTotalSteps(answers: FinderAnswers): number {
  return needsSharingQuestion(answers) ? 3 : 2;
}

const REC_PROJECT: FinderRecommendation = {
  id: 'rec-project',
  recommendedTool: 'Copilot-Projekt',
  toolIds: ['projects'],
  isCombination: false,
  reasoning:
    'Du arbeitest hauptsächlich allein und möchtest Chats, Aufgaben, Referenzdateien sowie eigene Projektanweisungen privat an einem Ort bündeln.',
  practiceExample:
    'Wöchentliches Statusreporting oder Ausarbeitung eines eigenen Konzepts mit festen Formatvorgaben.',
  advantages: [
    'Standardmäßig privat für den Ersteller',
    'Eigene Projektanweisungen überschreiben globale Vorgaben',
    'Bündelt Chats, Cowork-Aufgaben, Referenzdateien und Outputs',
  ],
  limitations: [
    'Keine gleichzeitige Team-Bearbeitung im Projektbereich',
    'Unbestätigte Nutzerberichte (Dez. 2026) zu Einschränkungen beim Start neuer Chats',
  ],
  prerequisites: [
    'Berechtigte Microsoft 365 Copilot-Lizenz',
    'Zugriff über Microsoft 365 Copilot App (Startseite → Projekte)',
  ],
  nextStep:
    'Lege in der Copilot App unter „Projekte“ einen neuen Bereich an, hinterlege 2–3 klare Projektanweisungen und lade deine wichtigsten Referenzdateien hoch.',
  officialDocUrl: 'https://support.microsoft.com/de-de/copilot',
  sourceIds: ['ms-support-copilot', 'community-projects-chat-limitation'],
  alternatives: [
    {
      toolId: 'workspaces',
      name: 'Copilot Workspace',
      reason: 'Sinnvoll, sobald mindestens eine weitere Person direkt im selben Kontext mitarbeiten soll.',
    },
  ],
};

const REC_WORKSPACE: FinderRecommendation = {
  id: 'rec-workspace',
  recommendedTool: 'Copilot Workspace',
  toolIds: ['workspaces'],
  isCombination: false,
  reasoning:
    'Dein Schwerpunkt liegt auf gemeinsamer Teamarbeit an Dokumenten, Wissen und Ergebnissen entlang eines laufenden Arbeitsstroms.',
  practiceExample:
    'Gemeinsames Projekt-Briefing, Launch-Steuerung oder abgestimmte Team-Wissensbasis.',
  advantages: [
    'Team-First-Zusammenarbeit mit geteiltem Kontext',
    'Gemeinsame Dateien, Copilot-Seiten und Besprechungsnotizen an einem Ort',
    'Volle Einbindung in Microsoft 365 Berechtigungen und Compliance',
  ],
  limitations: [
    'Einzelne Team-Features hängen vom aktuellen Tenant-Rollout ab',
    'Erfordert passende SharePoint-/OneDrive-Berechtigungen für alle Beteiligten',
  ],
  prerequisites: [
    'Qualifizierte Microsoft Copilot- oder Copilot-Chat-Lizenz',
    'SharePoint- und OneDrive-Dienstplan',
  ],
  nextStep:
    'Erstelle einen Copilot Workspace, lade die benötigten Teammitglieder gezielt ein und verknüpfe die zentralen Projektdokumente.',
  officialDocUrl: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
  sourceIds: ['ms-learn-copilot', 'ms-support-copilot'],
  alternatives: [
    {
      toolId: 'projects',
      name: 'Copilot-Projekt',
      reason: 'Besser geeignet, wenn du zunächst ungestört und privat vordenken möchtest.',
    },
  ],
};

const REC_NOTEBOOK_OR_WORKSPACE: FinderRecommendation = {
  id: 'rec-notebook-workspace',
  recommendedTool: 'Copilot-Notizbuch bzw. Copilot Workspace (abhängig vom Produktstand)',
  toolIds: ['notebooks', 'workspaces'],
  isCombination: false,
  reasoning:
    'Für quellenorientierte Wissensarbeit nutzt du kuratierte Dokumente, Links und Notizen. Microsoft entwickelt Copilot-Notizbücher aktuell zu Copilot Workspaces weiter – die genaue Oberfläche hängt vom Rollout-Stand deines Tenants ab.',
  practiceExample:
    'Einarbeitung in komplexe Richtlinien, Aufbau eines Lernleitfadens oder strukturierte Themenrecherche.',
  advantages: [
    'Antworten stützen sich gezielt auf deine ausgewählten Quellen',
    'Bestehende Notizbücher werden ohne Inhaltsverlust in Workspaces überführt',
    'Bei Bedarf direkt im Team teilbar',
  ],
  limitations: [
    'Übergangsphase zwischen Notizbuch- und Workspace-Oberfläche je nach Tenant',
    'Keine direkte Projektanweisungs-Steuerung wie in Copilot-Projekten verifiziert',
  ],
  prerequisites: [
    'Qualifizierte Copilot- oder Copilot-Chat-Lizenz',
    'OneDrive-/SharePoint-Dienstplan',
  ],
  nextStep:
    'Prüfe in deiner Copilot App, ob bereits „Workspaces“ oder noch „Notizbücher“ angezeigt wird, und starte mit 3–5 kuratierten Kerndokumenten.',
  officialDocUrl: 'https://support.microsoft.com/de-de/copilot',
  sourceIds: ['ms-support-copilot', 'ms-roadmap-m365'],
  alternatives: [
    {
      toolId: 'projects',
      name: 'Copilot-Projekt',
      reason: 'Sinnvoll, wenn du zusätzlich feste Projektanweisungen und Cowork-Aufgaben für dich allein brauchst.',
    },
  ],
};

const REC_COMBINATION: FinderRecommendation = {
  id: 'rec-combination',
  recommendedTool: 'Kombination aus Copilot-Projekt und Copilot Workspace',
  toolIds: ['projects', 'workspaces'],
  isCombination: true,
  reasoning:
    'Du möchtest zunächst allein und geschützt vordenken, die Ergebnisse aber später im Team weiterbearbeiten. Die Kombination trennt saubere Einzelentwicklung von der Team-Phase.',
  practiceExample:
    'Konzept-Vorentwurf im privaten Copilot-Projekt ausarbeiten und das reife Ergebnis anschließend in den Team-Workspace überführen.',
  advantages: [
    'Ungestörte Entwurfsphase mit eigenen Projektanweisungen',
    'Klare Übergabe reifer Ergebnisse statt unfertiger Zwischenstände',
    'Saubere Team-Zusammenarbeit in der zweiten Phase',
  ],
  limitations: [
    'Erfordert bewusste Übergabe des finalen Stands, damit keine Doppelpflege entsteht',
  ],
  prerequisites: [
    'Berechtigte Microsoft 365 Copilot-Lizenz',
    'SharePoint-/OneDrive-Dienstplan für den anschließenden Team-Workspace',
  ],
  nextStep:
    'Starte mit einem privaten Copilot-Projekt für deinen Entwurf und überführe das abgestimmte Output-Dokument anschließend in einen Copilot Workspace.',
  officialDocUrl: 'https://support.microsoft.com/de-de/copilot',
  sourceIds: ['ms-support-copilot', 'ms-learn-copilot'],
  alternatives: [
    {
      toolId: 'workspaces',
      name: 'Direkt im Copilot Workspace starten',
      reason: 'Wenn das Team von Tag 1 an mitlesen oder kommentieren soll.',
    },
  ],
};

/**
 * Ermittelt deterministisch eine Empfehlung aus den gewählten Antworten.
 * Gibt null zurück, solange erforderliche Antworten fehlen.
 */
export function evaluateFinder(answers: FinderAnswers): FinderRecommendation | null {
  const { workMode, primaryGoal, sharingIntent } = answers;
  if (!workMode || !primaryGoal) {
    return null;
  }

  if (needsSharingQuestion(answers) && !sharingIntent) {
    return null;
  }

  if (workMode === 'team') {
    if (primaryGoal === 'collect_knowledge' || primaryGoal === 'analyze_docs') {
      return {
        ...REC_WORKSPACE,
        reasoning:
          'Da du gemeinsam mit Kolleginnen und Kollegen Informationen analysierst bzw. Wissen sammelst, ist ein Copilot Workspace (Weiterentwicklung der Notizbücher) die passende Wahl.',
      };
    }
    return REC_WORKSPACE;
  }

  if (workMode === 'hybrid') {
    if (sharingIntent === 'stay_private') {
      return REC_PROJECT;
    }
    if (sharingIntent === 'team_collab') {
      return REC_WORKSPACE;
    }
    if (primaryGoal === 'analyze_docs' || primaryGoal === 'collect_knowledge') {
      return {
        ...REC_COMBINATION,
        reasoning:
          'Du beginnst allein mit der Auswertung und teilst später. Nutze ein privates Copilot-Projekt (oder Notizbuch) für die Vorarbeit und überführe das Ergebnis anschließend in einen Copilot Workspace.',
      };
    }
    return REC_COMBINATION;
  }

  // workMode === 'solo'
  if (sharingIntent === 'team_collab') {
    return REC_WORKSPACE;
  }
  if (sharingIntent === 'share_later') {
    return REC_COMBINATION;
  }

  if (primaryGoal === 'collect_knowledge' || primaryGoal === 'analyze_docs') {
    return REC_NOTEBOOK_OR_WORKSPACE;
  }

  return REC_PROJECT;
}
