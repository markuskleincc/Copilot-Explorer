import type {
  FinderAnswers,
  FinderOption,
  FinderRecommendation,
  FinderRefinement,
  FinderTask,
} from '../types/domain';

export const TASK_OPTIONS: FinderOption<FinderTask>[] = [
  {
    value: 'capture_share',
    label: 'Chat-Ergebnis festhalten & gemeinsam weiterbearbeiten',
    description:
      'Eine gute Copilot-Antwort sofort in eine lebendige, teilbare Seite überführen.',
  },
  {
    value: 'research_sources',
    label: 'Thema gründlich recherchieren & Quellen auswerten',
    description:
      'Umfangreiche Dokumente, Richtlinien oder Web-Wissen gezielt durchdringen.',
  },
  {
    value: 'analyze_data',
    label: 'Tabellen, Excel-Dateien, CSV oder Zahlendaten auswerten',
    description:
      'Aus unübersichtlichen Rohdaten Trends, Kennzahlen und Diagramme gewinnen.',
  },
  {
    value: 'organize_workstream',
    label: 'Laufendes Thema mit Dateien, Chats & Regeln organisieren',
    description:
      'Kontext, Referenzdateien und Anweisungen dauerhaft bündeln statt neu zu erklären.',
  },
  {
    value: 'build_automation',
    label: 'Wiederkehrende Aufgabe als Agent oder Skill standardisieren',
    description:
      'Einen eigenen KI-Helfer, Workflow oder ein wiederverwendbares Aufgaben-Rezept bauen.',
  },
  {
    value: 'delegate_tasks',
    label: 'E-Mails, Termine und Aufgaben planen/erledigen',
    description:
      'Mails, Termine, Dokumente und Ablage als zusammenhängenden Ablauf delegieren.',
  },
  {
    value: 'meeting_workflow',
    label: 'Meetings strukturieren, transkribieren & protokollieren',
    description:
      'Agenda, Live-Notizen, Entscheidungen und Aufgaben sauber im Team festhalten.',
  },
  {
    value: 'ask_copilot',
    label: 'Kurze Frage, Entwurf oder Idee im Chat klären',
    description:
      'Schnelle Antwort, Formulierung oder Zusammenfassung ohne Spezialwerkzeug.',
  },
  {
    value: 'write_document',
    label: 'Dokumente, Berichte & Texte in Word entwerfen und überarbeiten',
    description:
      'Aus Stichpunkten oder Dateien einen strukturierten Text machen, kürzen, umformulieren und prüfen.',
  },
  {
    value: 'create_presentation',
    label: 'Präsentationen aus Inhalten erstellen und Folien verdichten',
    description:
      'Aus einem Konzept, Bericht oder Stichpunkten einen Foliensatz mit klarer Storyline bauen.',
  },
  {
    value: 'manage_email',
    label: 'E-Mails und Termine im Outlook-Arbeitsalltag steuern',
    description:
      'Lange Mail-Threads zusammenfassen, Antworten entwerfen und Termine vorbereiten.',
  },
  {
    value: 'team_collaboration',
    label: 'Teamarbeit, Meetings und Wissen in Teams & Co. organisieren',
    description:
      'Meeting-Erkenntnisse, Team-Chats, Notizen und Wissensseiten gemeinsam nutzbar machen.',
  },
  {
    value: 'plan_work',
    label: 'Projekte und Aufgaben in Planner planen und nachverfolgen',
    description:
      'Aufgabenstruktur, Verantwortlichkeiten und Status aus Projektdaten ableiten.',
  },
  {
    value: 'develop_code',
    label: 'Code schreiben, prüfen und refaktorisieren (GitHub Copilot)',
    description:
      'Unterstützung für Entwicklung, Tests und Pull-Request-Reviews.',
  },
];

export function getRefinementPrompt(task: FinderTask | undefined): {
  title: string;
  options: FinderOption<FinderRefinement>[];
} | null {
  if (task === 'organize_workstream') {
    return {
      title: 'Wer soll mit diesem Arbeitsbereich arbeiten?',
      options: [
        {
          value: 'solo_private',
          label: 'Nur ich allein (dauerhaft privat)',
          description:
            'Geschützter Bereich für meine eigenen Chats, Anweisungen und Outputs.',
        },
        {
          value: 'team_shared',
          label: 'Direkt gemeinsam im Team',
          description:
            'Alle Projektmitglieder arbeiten zusammen an Dateien, Seiten und Notizen.',
        },
        {
          value: 'hybrid_handover',
          label: 'Erst allein vordenken, später ans Team übergeben',
          description:
            'Ungestörte Entwurfsphase mit sauberer Übergabe des reifen Ergebnisses.',
        },
      ],
    };
  }

  if (task === 'build_automation') {
    return {
      title: 'Was soll dein Helfer oder Ablauf konkret leisten?',
      options: [
        {
          value: 'm365_knowledge_agent',
          label: 'Nur Microsoft 365-Dateien und -Infos nutzen',
          description:
            'Schneller Spezial-Assistent für interne Fragen, Checklisten oder Vorbereitungen.',
        },
        {
          value: 'external_workflow_agent',
          label: 'Andere Programme oder Dienste anbinden (z. B. CRM, Datenbank)',
          description:
            'Professioneller Agent mit Konnektoren, Genehmigungen und systematischen Tests.',
        },
        {
          value: 'reusable_skill',
          label: 'Wiederkehrende Aufgaben in Outlook, Teams, Word automatisieren',
          description:
            'Wie ein Kochrezept, das immer nach denselben Regeln formatiert oder prüft.',
        },
      ],
    };
  }

  if (task === 'research_sources') {
    return {
      title: 'Wie soll Copilot bei der Recherche vorgehen?',
      options: [
        {
          value: 'deep_research',
          label: 'Mehrstufige Tiefenrecherche über Arbeitsdaten & Web',
          description:
            'Copilot denkt in mehreren Schritten und liefert einen ausführlichen Quellenbericht.',
        },
        {
          value: 'strict_sources',
          label: 'Streng nur auf meinen ausgewählten Dokumenten & Links aufbauen',
          description:
            'Kuratiertes Wissenspaket zum gezielten Nachschlagen und Lernen.',
        },
      ],
    };
  }

  return null;
}

export function needsRefinementQuestion(answers: FinderAnswers): boolean {
  return getRefinementPrompt(answers.task) !== null;
}

export function getTotalSteps(answers: FinderAnswers): number {
  return needsRefinementQuestion(answers) ? 2 : 1;
}

const RECOMMENDATIONS: Record<string, FinderRecommendation> = {
  pages: {
    id: 'rec-pages',
    recommendedTool: 'Copilot Pages',
    toolIds: ['copilot-pages'],
    isCombination: false,
    reasoning:
      'Copilot Pages verwandelt eine Chat-Antwort mit einem Klick in eine lebendige, dauerhafte Seite, auf der du und dein Team Seite an Seite mit Copilot weiterarbeiten.',
    practiceExample:
      'Aus einer Chat-Zusammenfassung direkt ein abgestimmtes Projekt-Briefing oder Workshop-Ergebnis machen.',
    advantages: [
      'Side-by-Side-Bearbeitung: Chat links, lebendige Seite rechts',
      'Sofort über SharePoint/OneDrive im Team teilbar',
      'Kein umständliches Copy-Paste in leere Word-Dateien',
    ],
    limitations: [
      'Benötigt SharePoint-/OneDrive-Speicherplatz im Tenant für das Teilen',
    ],
    prerequisites: ['Microsoft Copilot / Copilot Chat mit aktivierten Copilot Pages'],
    nextStep:
      'Klicke unter einer guten Copilot-Antwort auf „Auf Seite bearbeiten“ und teile den Link mit deinem Team.',
    officialDocUrl: 'https://support.microsoft.com/de-de/copilot',
    sourceIds: ['ms-support-copilot'],
    plainGlossary: [
      {
        term: 'Copilot Pages',
        explanation:
          'Eine dauerhafte, teilbare Arbeitsseite direkt neben dem Copilot-Chat – wie ein gemeinsames Dokument, das direkt aus einer Chat-Antwort entsteht.',
        howToOpen:
          'In Copilot Chat unter einer Antwort auf „Auf Seite bearbeiten“ klicken → Seite öffnet sich rechts daneben.',
      },
      {
        term: 'SharePoint / OneDrive',
        explanation:
          'Der zentrale Microsoft-365-Dateispeicher im Hintergrund, auf dem deine geteilten Copilot-Seiten sicher abgelegt werden.',
        howToOpen:
          'Über den „Teilen“-Button oben rechts in der Copilot Page direkt als Link für Kolleginnen freigeben.',
      },
    ],
    alternatives: [
      {
        toolId: 'workspaces',
        name: 'Copilot Workspace',
        reason: 'Besser, wenn viele Dateien, Besprechungsnotizen und ein längerer Projektstrom gebündelt werden.',
      },
      {
        toolId: 'copilot-loop',
        name: 'Copilot in Loop',
        reason: 'Wenn das Ergebnis als gemeinsam gepflegte Live-Seite im Team weiterleben soll.',
      },
      {
        toolId: 'copilot-onenote',
        name: 'Copilot in OneNote',
        reason: 'Wenn persönliche Notizen und Protokolle im Notizbuch bleiben sollen.',
      },
    ],
  },
  researcher: {
    id: 'rec-researcher',
    recommendedTool: 'Researcher Agent',
    toolIds: ['researcher'],
    isCombination: false,
    reasoning:
      'Der vorgefertigte Researcher Agent kombiniert ein mehrstufiges Reasoning-Modell mit deinen Arbeitsdaten und dem Web – ideal für komplexe Hintergrundanalysen.',
    practiceExample:
      'Erstellung eines fundierten Themen- oder Kundenbriefings aus internen Unterlagen und aktuellen Web-Quellen.',
    advantages: [
      'Arbeitet mehrstufig statt nur auf einen einzelnen Prompt zu reagieren',
      'Verknüpft Arbeitskontext (Work IQ) mit Webdaten',
      'Liefert strukturierte Berichte mit Quellenangaben',
    ],
    limitations: [
      'Längere Laufzeit als ein Kurz-Chat; Rollout- und lizenzabhängig',
      'Quellen und Schlussfolgerungen müssen vor Verwendung geprüft werden',
    ],
    prerequisites: ['Microsoft 365 Copilot-Lizenz mit aktiviertem Researcher Agent'],
    nextStep:
      'Wähle in Copilot Chat den Researcher Agent aus und gib Thema, Zielgruppe und gewünschte Gliederung vor.',
    officialDocUrl: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
    sourceIds: ['ms-learn-copilot'],
    relatedRecipeId: 'recipe-excel-cleanup',
    plainGlossary: [
      {
        term: 'Copilot in Excel',
        explanation:
          'Die Copilot-Seitenleiste direkt in deiner geöffneten Excel-Tabelle – ideal für einzelne Dateien.',
        howToOpen:
          'Datei auf OneDrive/SharePoint speichern → Tabelle mit Strg+T formatieren → Menüband „Start“ → rechts auf „Copilot“ klicken.',
      },
      {
        term: 'Analyst Agent',
        explanation:
          'Ein spezieller Daten-Assistent in Copilot Chat, der auch mehrere Tabellen/CSV-Dateien zusammen auswertet und Diagramme baut.',
        howToOpen:
          'Microsoft 365 Copilot Chat öffnen → links unter „Agents“ den „Analyst“ wählen → Excel-/CSV-Dateien per „+“ anhängen.',
      },
    ],
    alternatives: [
      {
        toolId: 'notebooks',
        name: 'Copilot-Notizbuch / Workspace',
        reason: 'Sinnvoll, wenn Antworten streng auf deine selbst ausgewählten Dokumente begrenzt bleiben sollen.',
      },
    ],
  },
  notebooks_strict: {
    id: 'rec-notebooks-strict',
    recommendedTool: 'Copilot-Notizbuch bzw. Copilot Workspace',
    toolIds: ['notebooks', 'workspaces'],
    isCombination: false,
    reasoning:
      'Du möchtest streng auf einer kuratierten Sammlung eigener Dokumente und Links arbeiten. Microsoft entwickelt Notizbücher aktuell zu Workspaces weiter – bestehende Inhalte bleiben erhalten.',
    practiceExample:
      'Einarbeitung in interne Richtlinien oder Vergleich zweier Konzeptfassungen auf Basis fester Quellen.',
    advantages: [
      'Antworten stützen sich gezielt auf deine hinterlegten Materialien',
      'Kein erneutes Hochladen bei jeder Rückfrage',
      'Bei Bedarf nahtlos im Team teilbar',
    ],
    limitations: [
      'Oberfläche hängt vom aktuellen Rollout-Stand (Notizbuch vs. Workspace) im Tenant ab',
    ],
    prerequisites: ['Qualifizierte Copilot- oder Copilot-Chat-Lizenz + OneDrive/SharePoint'],
    nextStep:
      'Lege ein Notizbuch bzw. einen Workspace mit 3–5 kuratierten Kerndokumenten an und stelle gezielte Vergleichsfragen.',
    officialDocUrl: 'https://support.microsoft.com/de-de/copilot',
    sourceIds: ['ms-support-copilot', 'ms-roadmap-m365'],
    relatedRecipeId: 'recipe-policy-check',
    plainGlossary: [
      {
        term: 'Copilot-Notizbuch / Workspace',
        explanation:
          'Ein abgeschotteter Arbeitsbereich, in dem Copilot sich streng auf deine selbst ausgewählten Dokumente und Links stützt – ohne Ablenkung durch fremde Dateien.',
        howToOpen:
          'In der Microsoft 365 Copilot App links im Menü „Notizbücher“ bzw. „Workspaces“ öffnen → „Neu“ → 3–5 Kerndokumente hinzufügen.',
      },
    ],
    alternatives: [
      {
        toolId: 'researcher',
        name: 'Researcher Agent',
        reason: 'Besser, wenn zusätzlich externe Web-Recherchen einfließen sollen.',
      },
    ],
  },
  analyst: {
    id: 'rec-analyst',
    recommendedTool: 'Analyst Agent (oder Copilot in Excel)',
    toolIds: ['analyst', 'copilot-excel'],
    isCombination: false,
    reasoning:
      'Der Analyst Agent denkt wie ein Datenanalyst über rohe Tabellen hinweg, führt Berechnungen sauber aus und erstellt Visualisierungen.',
    practiceExample:
      'Monatliche Kosten- oder Service-Delivery-Auswertung über mehrere Export-Tabellen hinweg.',
    advantages: [
      'Rechnet nachvollziehbar über Rohdaten statt Zahlen nur zu schätzen',
      'Erstellt Trends, Ausreißer-Analysen und Diagramme ohne Programmierkenntnisse',
    ],
    limitations: [
      'Rollout- und lizenzabhängig; benötigt saubere Spaltenüberschriften',
      'Kennzahlen vor Management-Berichten stichprobenartig gegenrechnen',
    ],
    prerequisites: ['Microsoft 365 Copilot-Lizenz mit Analyst Agent bzw. Copilot in Excel'],
    nextStep:
      'Öffne deine Testtabelle im Analyst Agent (oder als formatierte Excel-Tabelle) und frage nach den Top-3-Auffälligkeiten.',
    officialDocUrl: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
    sourceIds: ['ms-learn-copilot'],
    relatedRecipeId: 'recipe-excel-cleanup',
    plainGlossary: [
      {
        term: 'Copilot in Excel',
        explanation:
          'Die Copilot-Seitenleiste direkt in deiner geöffneten Excel-Tabelle – ideal für einzelne Dateien.',
        howToOpen:
          'Datei auf OneDrive/SharePoint speichern → Tabelle mit Strg+T formatieren → Menüband „Start“ → rechts auf „Copilot“ klicken.',
      },
      {
        term: 'Analyst Agent',
        explanation:
          'Ein spezieller Daten-Assistent in Copilot Chat, der auch mehrere Tabellen/CSV-Dateien zusammen auswertet und Diagramme baut.',
        howToOpen:
          'Microsoft 365 Copilot Chat öffnen → links unter „Agents“ den „Analyst“ wählen → Excel-/CSV-Dateien per „+“ anhängen.',
      },
    ],
    alternatives: [
      {
        toolId: 'skills-plugins',
        name: 'Skills & Plugins',
        reason: 'Ideal, wenn dieselbe Tabellenformatierung jede Woche nach festen Regeln wiederholt werden soll.',
      },
    ],
  },
  projects: {
    id: 'rec-projects',
    recommendedTool: 'Copilot-Projekt',
    toolIds: ['projects'],
    isCombination: false,
    reasoning:
      'Für deine private, fortlaufende Arbeit bündelt ein Copilot-Projekt zusammengehörige Chats, Cowork-Aufgaben, Referenzdateien und eigene Projektanweisungen an einem geschützten Ort.',
    practiceExample:
      'Wöchentliches Statusreporting oder eigenes Konzept mit festen Format- und Stilvorgaben.',
    advantages: [
      'Standardmäßig privat für den Ersteller',
      'Eigene Projektanweisungen überschreiben globale Vorgaben',
      'Bündelt Chats, Aufgaben, Referenzdateien und Outputs',
    ],
    limitations: [
      'Nicht für gleichzeitige Team-Bearbeitung gedacht',
      'Unbestätigte Nutzerberichte (Dez. 2026) zu Einschränkungen beim Start neuer Chats',
    ],
    prerequisites: ['Berechtigte Microsoft 365 Copilot-Lizenz'],
    nextStep:
      'Lege unter „Start → Projekte“ ein neues Projekt an, hinterlege 2–3 klare Projektanweisungen und lade deine Referenzdateien hoch.',
    officialDocUrl: 'https://support.microsoft.com/de-de/copilot',
    sourceIds: ['ms-support-copilot', 'community-projects-chat-limitation'],
    alternatives: [
      {
        toolId: 'workspaces',
        name: 'Copilot Workspace',
        reason: 'Sobald mindestens eine zweite Person direkt im Kontext mitarbeiten soll.',
      },
    ],
  },
  workspaces: {
    id: 'rec-workspaces',
    recommendedTool: 'Copilot Workspace',
    toolIds: ['workspaces'],
    isCombination: false,
    reasoning:
      'Ein Copilot Workspace bietet deinem Team einen zentralen, geteilten Raum für Dokumente, Copilot-Seiten, Besprechungsnotizen und laufende Abstimmung.',
    practiceExample:
      'Gemeinsame Launch-Steuerung, Abteilungs-Wissensbasis oder kontinuierliches Projekt-Briefing.',
    advantages: [
      'Team-First-Zusammenarbeit mit geteiltem Kontext und Aktivitätsübersicht',
      'Volle Einbindung in Microsoft 365 Berechtigungen und Compliance',
    ],
    limitations: [
      'Einzelne Team-Features hängen vom aktuellen Tenant-Rollout ab',
      'Setzt passende SharePoint-/OneDrive-Berechtigungen voraus',
    ],
    prerequisites: ['Qualifizierte Copilot-Lizenz + SharePoint/OneDrive-Dienstplan'],
    nextStep:
      'Erstelle einen Copilot Workspace, lade nur die aktiv mitarbeitenden Kolleginnen ein und verknüpfe die zentralen Projektdateien.',
    officialDocUrl: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
    sourceIds: ['ms-learn-copilot', 'ms-support-copilot'],
    relatedRecipeId: 'recipe-steering-status',
    plainGlossary: [
      {
        term: 'Copilot Workspace',
        explanation:
          'Der gemeinsame Team-Raum in Microsoft 365 Copilot, in dem Dokumente, Besprechungsnotizen und Copilot-Seiten für ein Projekt zusammenlaufen.',
        howToOpen:
          'In der Microsoft 365 Copilot App unter „Workspaces“ → „Neuen Workspace erstellen“ → Teammitglieder einladen.',
      },
      {
        term: 'SharePoint-Berechtigungen',
        explanation:
          'Regelt, wer im Team welche verknüpften Dateien sehen oder bearbeiten darf – Copilot übernimmt diese Rechte automatisch.',
        howToOpen:
          'Beim Einladen in den Workspace nur die Kolleginnen hinzufügen, die auch Zugriff auf den Projektordner haben.',
      },
    ],
    alternatives: [
      {
        toolId: 'copilot-pages',
        name: 'Copilot Pages',
        reason: 'Schlanker, wenn nur ein einzelnes Ergebnis schnell gemeinsam bearbeitet werden soll.',
      },
    ],
  },
  combination: {
    id: 'rec-combination',
    recommendedTool: 'Kombination aus Copilot-Projekt & Copilot Workspace',
    toolIds: ['projects', 'workspaces'],
    isCombination: true,
    reasoning:
      'Du trennst saubere Einzelentwicklung von der Team-Phase: Erst ungestört im privaten Projekt mit eigenen Anweisungen entwerfen, dann das reife Ergebnis in den Team-Workspace übergeben.',
    practiceExample:
      'Vorbereitung eines Jahresplans durch die Teamleitung und anschließende Detailplanung im Team-Workspace.',
    advantages: [
      'Ungestörte Entwurfsphase ohne unfertige Zwischenstände im Team',
      'Klare Übergabe reifer Outputs in den gemeinsamen Workspace',
    ],
    limitations: [
      'Erfordert bewusste Übergabe, damit keine zwei Versionen gepflegt werden',
    ],
    prerequisites: ['Microsoft 365 Copilot-Lizenz + SharePoint/OneDrive für das Team'],
    nextStep:
      'Starte dein Rohkonzept im privaten Copilot-Projekt und stelle den abgestimmten Output anschließend im Team-Workspace bereit.',
    officialDocUrl: 'https://support.microsoft.com/de-de/copilot',
    sourceIds: ['ms-support-copilot'],
    plainGlossary: [
      {
        term: 'Copilot Pages',
        explanation:
          'Eine dauerhafte, teilbare Arbeitsseite direkt neben dem Copilot-Chat – wie ein gemeinsames Dokument, das direkt aus einer Chat-Antwort entsteht.',
        howToOpen:
          'In Copilot Chat unter einer Antwort auf „Auf Seite bearbeiten“ klicken → Seite öffnet sich rechts daneben.',
      },
      {
        term: 'SharePoint / OneDrive',
        explanation:
          'Der zentrale Microsoft-365-Dateispeicher im Hintergrund, auf dem deine geteilten Copilot-Seiten sicher abgelegt werden.',
        howToOpen:
          'Über den „Teilen“-Button oben rechts in der Copilot Page direkt als Link für Kolleginnen freigeben.',
      },
    ],
    alternatives: [
      {
        toolId: 'workspaces',
        name: 'Direkt im Copilot Workspace starten',
        reason: 'Wenn das Team von Tag 1 an mitlesen oder kommentieren soll.',
      },
    ],
  },
  agentBuilder: {
    id: 'rec-agent-builder',
    recommendedTool: 'Agent Builder',
    toolIds: ['agent-builder'],
    isCombination: false,
    reasoning:
      'Ohne Programmieraufwand baust du im Agent Builder in natürlicher Sprache einen wiederverwendbaren Spezial-Assistenten auf Basis deiner Microsoft-365-Wissensquellen.',
    practiceExample:
      'Team-Onboarding-Helfer, Meeting-Vorbereitungsagent oder Fragenkatalog-Assistent.',
    advantages: [
      'Kein Code nötig – direkt in Copilot Chat / SharePoint erstellbar',
      'Gezielte Wissensquellen und feste Anweisungen',
      'Später bei Bedarf nach Copilot Studio übernehmbar',
    ],
    limitations: [
      'Kann keine externen APIs oder komplexen Systemaktionen ansteuern',
    ],
    prerequisites: ['Microsoft 365 Copilot-Umgebung mit aktiviertem Agent Builder'],
    nextStep:
      'Nutze die Interview-Methode aus KIKA-020 (Copilot erst 5 Fragen stellen lassen) und übernimm die Anweisung in Agent Builder.',
    officialDocUrl:
      'https://learn.microsoft.com/de-de/microsoft-365/copilot/extensibility/agent-builder-build-agents',
    sourceIds: ['ms-learn-copilot'],
    relatedRecipeId: 'recipe-agent-interview',
    plainGlossary: [
      {
        term: 'Agent Builder',
        explanation:
          'Ein einfacher Assistenten-Baukasten in normaler Alltagssprache – du beschreibst, was der Helfer tun soll, und wählst deine M365-Dateien aus.',
        howToOpen:
          'In Microsoft 365 Copilot Chat links auf „Agent erstellen“ (oder in SharePoint auf „Agent erstellen“) klicken.',
      },
      {
        term: 'Wissensquellen (Grounding)',
        explanation:
          'Die konkreten SharePoint-Ordner, Word-Dateien oder Handbücher, aus denen dein Agent seine Antworten ziehen darf.',
        howToOpen:
          'Im Agent Builder unter „Wissen“ per „+“ die gewünschten SharePoint-Sites oder Dateien verknüpfen.',
      },
    ],
    alternatives: [
      {
        toolId: 'copilot-studio',
        name: 'Copilot Studio',
        reason: 'Nötig, sobald externe Systeme, APIs oder Genehmigungs-Workflows angebunden werden.',
      },
    ],
  },
  copilotStudio: {
    id: 'rec-copilot-studio',
    recommendedTool: 'Copilot Studio',
    toolIds: ['copilot-studio'],
    isCombination: false,
    reasoning:
      'Wenn dein Agent externe Systeme anbinden, Konnektoren nutzen, mehrstufige Workflows auslösen oder systematisch getestet und gouverniert werden muss, ist Copilot Studio die richtige Plattform.',
    practiceExample:
      'Abteilungs-Assistent mit Ticket-System-Anbindung, Freigabe-Workflow und automatischen Testfällen.',
    advantages: [
      'Über 1.500 Konnektoren, eigene APIs und Workflow-Logik',
      'Interaktive Tests und saubere Trennung von Entwicklung und Produktion',
    ],
    limitations: [
      'Erfordert eigene Lizenzierung bzw. Kapazitäten und IT-Governance',
    ],
    prerequisites: ['Copilot Studio Umgebung und Abstimmung mit der IT-Governance'],
    nextStep:
      'Definiere Ziel, erlaubte Datenquellen, menschliche Freigabepunkte und 3–5 Testfälle, bevor du den Agenten baust.',
    officialDocUrl: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-overview',
    sourceIds: ['ms-learn-copilot'],
    alternatives: [
      {
        toolId: 'agent-builder',
        name: 'Agent Builder',
        reason: 'Deutlich schneller, wenn reines M365-Wissen ohne externe Aktionen genügt.',
      },
    ],
  },
  skillsPlugins: {
    id: 'rec-skills-plugins',
    recommendedTool: 'Skills & Plugins',
    toolIds: ['skills-plugins'],
    isCombination: false,
    reasoning:
      'Skills verpacken wiederkehrende Büro-Abläufe (z. B. Tabellen einheitlich formatieren, Folien prüfen) wie ein Kochrezept, das jederzeit wiederverwendet werden kann.',
    practiceExample:
      'Standardisierte Aufbereitung von Excel-Exporten oder einheitlicher Qualitäts-Check für Präsentationen.',
    advantages: [
      'Wiederholbare Qualität für alle Kolleginnen ohne langes Prompten',
      'Plugins können mehrere Skills und Werkzeuge bündeln',
    ],
    limitations: [
      'Verfügbarkeit und automatische Auswahl variieren je nach M365-App und Rollout',
    ],
    prerequisites: ['Unterstützte M365 Copilot-App; neue Skills erst mit Testdaten prüfen'],
    nextStep:
      'Formuliere deine Standard-Regeln als klares Rezept (siehe KIKA-022) und teste es an einer Beispieldatei.',
    officialDocUrl: 'https://learn.microsoft.com/de-de/plugins/plugin-type-skills',
    sourceIds: ['ms-learn-copilot'],
    alternatives: [
      {
        toolId: 'agent-builder',
        name: 'Agent Builder',
        reason: 'Besser, wenn ein interaktiver Dialog mit Rückfragen im Vordergrund steht.',
      },
    ],
  },
  cowork: {
    id: 'rec-cowork',
    recommendedTool: 'Copilot Cowork',
    toolIds: ['cowork'],
    isCombination: false,
    reasoning:
      'Copilot Cowork geht über reine Textvorschläge hinaus: Es plant mehrstufige Aufgaben über Outlook, Kalender, Teams und Dateien und führt sie nach deiner Freigabe aus.',
    practiceExample:
      'Wochenvorbereitung, Zusammenstellen von Unterlagen, Entwerfen von Mails und Planen von Terminen in einem Zug.',
    advantages: [
      'Plant Abläufe transparent und erledigt Arbeitsschritte übergreifend',
      'Fordert vor sensiblen Aktionen ausdrücklich menschliche Genehmigung ein',
    ],
    limitations: [
      'Rollout- und lizenzabhängig (teils Copilot Credits); erfordert IT-Freigabe',
    ],
    prerequisites: ['Berechtigte Microsoft 365 Copilot-Lizenz & aktivierte Agent-Governance'],
    nextStep:
      'Prüfe in deiner Copilot App (oder bei deiner IT), ob Cowork bereits freigeschaltet ist, und starte mit einer risikoarmen Vorbereitungsaufgabe.',
    officialDocUrl: 'https://techcommunity.microsoft.com/category/microsoft365copilot',
    sourceIds: ['ms-techcommunity-copilot', 'ms-learn-copilot'],
    relatedRecipeId: 'recipe-email-triage',
    relatedRecipeIds: ['recipe-email-triage', 'recipe-outlook-commitments'],
    plainGlossary: [
      {
        term: 'Copilot Cowork',
        explanation:
          'Ein ausführender Assistent, der nicht nur Texte vorschlägt, sondern mehrstufige Abläufe (Mails vorbereiten, Termine planen) nach deiner Freigabe selbst erledigt.',
        howToOpen:
          'In der Copilot App prüfen, ob Cowork im Tenant freigeschaltet ist – ansonsten für E-Mail/Kalender direkt Copilot in Outlook nutzen.',
      },
      {
        term: 'Copilot Credits',
        explanation:
          'Nutzungsbasierte Abrechnungseinheit für bestimmte erweiterte Agenten-Aktionen – je nach Unternehmenslizenz relevant.',
        howToOpen:
          'Im Zweifel kurz bei der IT nachfragen, ob Cowork bereits freigegeben ist.',
      },
    ],
    alternatives: [
      {
        toolId: 'projects',
        name: 'Copilot-Projekt',
        reason: 'Bereits heute nutzbar, um zugehörige Aufgaben und Outputs strukturiert zu sammeln.',
      },
      {
        toolId: 'copilot-outlook',
        name: 'Copilot in Outlook',
        reason: 'Wenn Postfach und Kalender im Mittelpunkt stehen und die Aufgabe dort bleiben soll.',
      },
    ],
  },
  facilitatorLoop: {
    id: 'rec-facilitator-loop',
    recommendedTool: 'Teams Transkript + Facilitator & Loop',
    toolIds: ['facilitator-loop'],
    isCombination: false,
    reasoning:
      'Für wirksame Meetings greifen drei Bausteine ineinander: Gespeicherte Transkripte als Faktenbasis, Facilitator für Live-Notizen und Loop für die gemeinsame Bearbeitung im Team.',
    practiceExample:
      '60-Minuten-Projektmeeting mit geteilter Loop-Agenda, Live-Strukturierung und sauberer Aufgabenkontrolle.',
    advantages: [
      'Weniger manuelles Protokollieren bei gleichzeitig klarer Verantwortung',
      'Geteilte Agenda und Aufgaben in Echtzeit über Loop',
    ],
    limitations: [
      'Facilitator und Transkription hängen von Lizenz und Organisationsrichtlinien ab',
      'KI-erkannte Aufgaben müssen immer menschlich bestätigt werden',
    ],
    prerequisites: ['Microsoft Teams mit Copilot-Lizenz und aktivierter Transkription/Loop'],
    nextStep:
      'Starte dein nächstes Meeting mit einer 3-Punkte-Agenda (erwartetes Ergebnis je Punkt) und prüfe das Transkript gezielt auf Entscheidungen.',
    officialDocUrl:
      'https://support.microsoft.com/en-us/office/facilitator-in-microsoft-teams-meetings-37657f91-39b5-40eb-9421-45141e3ce9f6',
    sourceIds: ['ms-support-copilot'],
    relatedRecipeId: 'recipe-meeting-90s',
    plainGlossary: [
      {
        term: 'Teams Transkript',
        explanation:
          'Die automatische Wort-für-Wort-Mitschrift des Meetings (wer hat wann was gesagt). Ohne Transkript weiß Copilot nach dem Termin nichts vom Gespräch.',
        howToOpen:
          'Während des Meetings oben auf „Mehr (…)“ → „Aufzeichnung und Transkription“ → „Transkription starten“. Nach dem Termin im Kalender-Eintrag unter „Zusammenfassung“.',
      },
      {
        term: 'Facilitator',
        explanation:
          'Ein KI-Assistent in Teams, der während des Meetings live Themen, Entscheidungen und Aufgaben mitschreibt (rollout-abhängig).',
        howToOpen:
          'Im Teams-Meeting unter „Notizen“ oder in den Besprechungsoptionen aktivieren (falls von deiner IT freigeschaltet).',
      },
      {
        term: 'Microsoft Loop',
        explanation:
          'Eine gemeinsame Live-Notiz-Box: Alle können gleichzeitig Agenda und Aufgaben abhaken – Änderungen aktualisieren sich überall automatisch.',
        howToOpen:
          'Im Teams-Termin auf „Notizen“ klicken – dort entsteht automatisch eine geteilte Loop-Komponente.',
      },
    ],
    alternatives: [
      {
        toolId: 'copilot-pages',
        name: 'Copilot Pages',
        reason: 'Ideal, um die fertige Meeting-Auswertung danach mit dem Team weiterzubearbeiten.',
      },
      {
        toolId: 'copilot-teams',
        name: 'Copilot in Teams',
        reason: 'Für Zusammenfassungen und Fragen direkt im Meeting- und Teamkontext.',
      },
      {
        toolId: 'copilot-planner',
        name: 'Copilot in Planner',
        reason: 'Wenn Aufgaben nach dem Meeting strukturiert weiterlaufen sollen.',
      },
    ],
  },
  chat: {
    id: 'rec-chat',
    recommendedTool: 'Copilot Chat',
    toolIds: ['copilot-chat'],
    isCombination: false,
    reasoning:
      'Copilot Chat ist der schnellste Einstieg für einzelne Fragen, Entwürfe und Zusammenfassungen – je nach Modus mit Web- oder Arbeitskontext.',
    practiceExample:
      'Eine Notiz in Klartext umformulieren, eine kurze Entscheidungsvorlage entwerfen oder eine Frage anhand berechtigter Arbeitsinhalte klären.',
    advantages: [
      'Schneller Einstieg ohne Spezialwerkzeug',
      'Work- und Web-Grounding je nach Modus',
      'Übergabe an Pages, Agenten und weitere Copilot-Werkzeuge möglich',
    ],
    limitations: [
      'Kein dauerhafter Projektkontext ohne Projekt oder Workspace',
      'Antworten und Quellen müssen geprüft werden',
      'Funktionsumfang unterscheidet sich zwischen Chat-Basis und M365 Copilot',
    ],
    prerequisites: [
      'Microsoft 365 Copilot App',
      'Für Work-Grounding: berechtigte Microsoft 365 Copilot-Lizenz',
    ],
    nextStep:
      'Öffne Copilot Chat, wähle „Arbeit“ oder „Web“ und beschreibe Ziel, Kontext und Ausgabeformat.',
    officialDocUrl: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
    sourceIds: ['ms-learn-copilot', 'ms-learn-training-catalog'],
    alternatives: [
      {
        toolId: 'copilot-word',
        name: 'Copilot in Word',
        reason: 'Wenn der Text direkt in einem Dokument entstehen und weiterbearbeitet werden soll.',
      },
      {
        toolId: 'copilot-teams',
        name: 'Copilot in Teams',
        reason: 'Wenn der Chat im Meeting- oder Teamkontext stattfinden soll.',
      },
    ],
  },
  word: {
    id: 'rec-word',
    recommendedTool: 'Copilot in Word',
    toolIds: ['copilot-word'],
    isCombination: false,
    reasoning:
      'Copilot in Word arbeitet direkt im geöffneten Dokument und kann Entwürfe, Kürzungen und Umformulierungen anhand deiner Dateien vornehmen.',
    practiceExample:
      'Monatskommentar, Konzept oder Interviewleitfaden aus Stichpunkten strukturiert entwerfen.',
    advantages: [
      'Arbeitet direkt im Dokument mit bestehendem Text',
      'Bezieht Dateien per Referenz ein',
      'Steuert Struktur, Länge und Tonalität über den Prompt',
    ],
    limitations: [
      'Text und Fakten müssen fachlich geprüft werden',
      'Kann bei fehlendem Kontext plausible Ergänzungen erfinden',
      'Setzt eine Microsoft 365 Copilot-Lizenz voraus',
    ],
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz',
      'Word im Web oder Desktop; Quelldateien in OneDrive/SharePoint',
    ],
    nextStep:
      'Öffne dein Dokument, starte Copilot im Menüband und nenne Ziel, Zielgruppe, Quellen und Format.',
    officialDocUrl: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
    sourceIds: ['ms-learn-copilot', 'ms-learn-training-catalog'],
    relatedRecipeId: 'recipe-fin-month-commentary',
    alternatives: [
      {
        toolId: 'copilot-chat',
        name: 'Copilot Chat',
        reason: 'Wenn du schnell einen Entwurf brauchst und noch kein Dokument geöffnet ist.',
      },
    ],
  },
  powerpoint: {
    id: 'rec-powerpoint',
    recommendedTool: 'Copilot in PowerPoint',
    toolIds: ['copilot-powerpoint'],
    isCombination: false,
    reasoning:
      'Copilot in PowerPoint erzeugt aus einem Dokument oder einer Gliederung einen Foliensatz und hilft beim Verdichten der Inhalte.',
    practiceExample:
      'Aus einem Word-Konzept in 15 Minuten eine Management-Präsentation mit acht Folien vorbereiten.',
    advantages: [
      'Erstellt Folienstrukturen aus vorhandenen Inhalten',
      'Kürzt Textwände und ergänzt Sprechernotizen',
      'Arbeitet im eigenen Firmen-Template weiter',
    ],
    limitations: [
      'Layout und Zahlen müssen nachgearbeitet werden',
      'Große Dokumente können die Detailtiefe begrenzen',
      'Setzt eine Microsoft 365 Copilot-Lizenz voraus',
    ],
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz',
      'PowerPoint im Web oder Desktop; Quelldokument in OneDrive/SharePoint',
    ],
    nextStep:
      'Öffne PowerPoint im Firmen-Master, starte Copilot und wähle „Präsentation aus Datei erstellen“.',
    officialDocUrl: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
    sourceIds: ['ms-learn-copilot', 'ms-learn-training-catalog'],
    relatedRecipeId: 'recipe-ppt-from-doc',
    alternatives: [
      {
        toolId: 'copilot-chat',
        name: 'Copilot Chat',
        reason: 'Wenn du zuerst nur die Storyline und Folienstruktur entwerfen willst.',
      },
    ],
  },
  outlook: {
    id: 'rec-outlook',
    recommendedTool: 'Copilot in Outlook',
    toolIds: ['copilot-outlook'],
    isCombination: false,
    reasoning:
      'Copilot in Outlook verdichtet Mail-Verläufe, entwirft Antworten und hilft beim Finden offener Zusagen und Termine.',
    practiceExample:
      'Einen 18-teiligen Mail-Thread in drei Zeilen zusammenfassen und eine Antwort mit klarer Entscheidungsfrage entwerfen.',
    advantages: [
      'Arbeitet direkt im Postfach und Kalender',
      'Entwirft Antworten im Kontext der Konversation',
      'Zieht Zusagen und Fristen aus E-Mails und Chats',
    ],
    limitations: [
      'Nur berechtigte Postfächer und Kalender sichtbar',
      'Entwürfe nie ungeprüft senden',
      'Setzt eine Microsoft 365 Copilot-Lizenz voraus',
    ],
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz',
      'Outlook im Web oder Desktop mit berechtigtem Postfach',
    ],
    nextStep:
      'Öffne die Mail oder den Termin, starte Copilot und frage gezielt nach Entscheidung, Zusagen oder Antwortentwurf.',
    officialDocUrl: 'https://support.microsoft.com/de-de/copilot',
    sourceIds: ['ms-learn-copilot', 'ms-support-copilot'],
    relatedRecipeId: 'recipe-outlook-commitments',
    alternatives: [
      {
        toolId: 'cowork',
        name: 'Copilot Cowork',
        reason: 'Wenn Mails, Termine und weitere Arbeitsschritte app-übergreifend geplant werden sollen.',
      },
      {
        toolId: 'copilot-chat',
        name: 'Copilot Chat',
        reason: 'Wenn du zunächst nur einen schnellen Textentwurf brauchst.',
      },
    ],
  },
  teams: {
    id: 'rec-teams',
    recommendedTool: 'Copilot in Teams',
    toolIds: ['copilot-teams'],
    isCombination: false,
    reasoning:
      'Copilot in Teams arbeitet im Meeting- und Teamkontext: Transkripte, Chatverläufe und Meeting-Fragen werden direkt nutzbar.',
    practiceExample:
      'Ein Projektmeeting nachbereiten und offene Entscheidungen samt Aufgaben aus dem Transkript ziehen.',
    advantages: [
      'Meeting-Zusammenfassungen und Aufgaben direkt in Teams',
      'Fragen zum laufenden oder vergangenen Meeting',
      'Zusammenfassungen von Chat- und Kanal-Threads',
    ],
    limitations: [
      'Transkription und Aufzeichnung müssen freigegeben sein',
      'Live-Funktionen hängen von Lizenz und Rollout ab',
      'Aufgaben müssen fachlich bestätigt werden',
    ],
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz',
      'Teams mit passender Lizenz und aktivierter Transkription',
    ],
    nextStep:
      'Öffne in Teams den Termin oder Chat, starte Copilot und frage nach Entscheidungen, Aufgaben und offenen Punkten.',
    officialDocUrl: 'https://support.microsoft.com/de-de/copilot',
    sourceIds: ['ms-learn-copilot', 'ms-support-copilot'],
    relatedRecipeId: 'recipe-meeting-90s',
    alternatives: [
      {
        toolId: 'copilot-loop',
        name: 'Copilot in Loop',
        reason: 'Wenn Agenda und Notizen als gemeinsam gepflegte Seite weiterleben sollen.',
      },
      {
        toolId: 'copilot-sharepoint',
        name: 'Copilot in SharePoint',
        reason: 'Wenn Teamwissen dauerhaft auf einer Site gepflegt werden soll.',
      },
      {
        toolId: 'copilot-onenote',
        name: 'Copilot in OneNote',
        reason: 'Wenn persönliche Meeting-Notizen im Notizbuch bleiben sollen.',
      },
    ],
  },
  planner: {
    id: 'rec-planner',
    recommendedTool: 'Copilot in Planner',
    toolIds: ['copilot-planner'],
    isCombination: false,
    reasoning:
      'Copilot in Planner strukturiert Projektpläne, Aufgaben und Status und hält die Planung im Team nachvollziehbar.',
    practiceExample:
      'Aus Kickoff-Stichpunkten einen Plan mit vier Phasen, Buckets, Aufgaben und Rollen erstellen.',
    advantages: [
      'Erzeugt Aufgabenstrukturen und Buckets aus Projektnotizen',
      'Fasst Planstatus und offene Punkte zusammen',
      'Verbindet Planung mit Meetings und Teams',
    ],
    limitations: [
      'Aufwandsschätzungen und Abhängigkeiten müssen geprüft werden',
      'Project Manager Agent ist lizenz- und rollouthängig',
      'Kein Ersatz für Projektgovernance und Budgetkontrolle',
    ],
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz',
      'Planner-Plan mit passenden Berechtigungen',
    ],
    nextStep:
      'Öffne den Planner-Plan, starte Copilot und beschreibe Phasen, Aufgaben, Rollen und Zieltermin.',
    officialDocUrl: 'https://support.microsoft.com/de-de/copilot',
    sourceIds: ['ms-learn-copilot', 'ms-support-copilot'],
    relatedRecipeId: 'recipe-planner-bootstrap',
    alternatives: [
      {
        toolId: 'copilot-teams',
        name: 'Copilot in Teams',
        reason: 'Wenn Aufgaben direkt aus Meeting-Transkripten entstehen.',
      },
      {
        toolId: 'copilot-excel',
        name: 'Copilot in Excel',
        reason: 'Wenn Plan und Status zahlenbasiert aus einer Tabelle kommen.',
      },
    ],
  },
  github: {
    id: 'rec-github',
    recommendedTool: 'GitHub Copilot',
    toolIds: ['github-copilot'],
    isCombination: false,
    reasoning:
      'GitHub Copilot unterstützt im Repository und in der IDE bei Code, Tests, Refactoring und Pull-Request-Reviews.',
    practiceExample:
      'Charakterisierungstests für eine Legacy-Klasse erzeugen und anschließend schrittweise refaktorisieren.',
    advantages: [
      'Arbeitet direkt im Repository und Pull Request',
      'Unterstützt Code, Tests und Erklärungen',
      'Findings können nach Schweregrad priorisiert werden',
    ],
    limitations: [
      'Ersetzt kein menschliches Approval',
      'Branch Protection, CI und SAST bleiben Pflicht',
      'Eigenes Lizenz- und Governance-Modell',
    ],
    prerequisites: [
      'GitHub-Copilot-Abonnement',
      'GitHub-Repository mit passenden Rechten',
    ],
    nextStep:
      'Öffne den Pull Request oder die Datei in der IDE, starte GitHub Copilot und formuliere Prüfauftrag samt Regeln.',
    officialDocUrl: 'https://docs.github.com/de/copilot',
    sourceIds: ['github-copilot-docs', 'ms-learn-training-catalog'],
    relatedRecipeId: 'recipe-dev-pr-review',
    alternatives: [],
  },
};

export function evaluateFinder(answers: FinderAnswers): FinderRecommendation | null {
  const { task, refinement } = answers;
  if (!task) {
    return null;
  }

  if (needsRefinementQuestion(answers) && !refinement) {
    return null;
  }

  switch (task) {
    case 'capture_share':
      return RECOMMENDATIONS.pages;
    case 'analyze_data':
      return RECOMMENDATIONS.analyst;
    case 'delegate_tasks':
      return RECOMMENDATIONS.cowork;
    case 'meeting_workflow':
      return RECOMMENDATIONS.facilitatorLoop;
    case 'ask_copilot':
      return RECOMMENDATIONS.chat;
    case 'write_document':
      return RECOMMENDATIONS.word;
    case 'create_presentation':
      return RECOMMENDATIONS.powerpoint;
    case 'manage_email':
      return RECOMMENDATIONS.outlook;
    case 'team_collaboration':
      return RECOMMENDATIONS.teams;
    case 'plan_work':
      return RECOMMENDATIONS.planner;
    case 'develop_code':
      return RECOMMENDATIONS.github;
    case 'research_sources':
      return refinement === 'strict_sources'
        ? RECOMMENDATIONS.notebooks_strict
        : RECOMMENDATIONS.researcher;
    case 'organize_workstream':
      if (refinement === 'team_shared') return RECOMMENDATIONS.workspaces;
      if (refinement === 'hybrid_handover') return RECOMMENDATIONS.combination;
      return RECOMMENDATIONS.projects;
    case 'build_automation':
      if (refinement === 'external_workflow_agent') {
        return RECOMMENDATIONS.copilotStudio;
      }
      if (refinement === 'reusable_skill') {
        return RECOMMENDATIONS.skillsPlugins;
      }
      return RECOMMENDATIONS.agentBuilder;
    default:
      return null;
  }
}
