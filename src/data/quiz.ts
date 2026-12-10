import type { QuizQuestion } from '../types/domain';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    type: 'single',
    topic: 'Copilot-Projekte',
    question: 'Wann ist ein Copilot-Projekt die beste Wahl?',
    options: [
      {
        id: 'a',
        text: 'Wenn ich allein an einem fortlaufenden Thema arbeite und Chats, Dateien sowie eigene Anweisungen bündeln möchte.',
      },
      {
        id: 'b',
        text: 'Wenn fünf Kolleginnen gleichzeitig live an einem gemeinsamen Dokument arbeiten müssen.',
      },
      {
        id: 'c',
        text: 'Wenn ich eine unternehmensweite Intranet-Seite veröffentlichen möchte.',
      },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Copilot-Projekte sind für persönliche, fortlaufende Arbeit konzipiert und standardmäßig privat für den Ersteller.',
    recommendedLabId: 'lab-1-personal-project',
    sourceId: 'ms-support-copilot',
  },
  {
    id: 'q2',
    type: 'single',
    topic: 'Copilot Workspaces',
    question: 'Wann sollte ein Copilot Workspace verwendet werden?',
    options: [
      {
        id: 'a',
        text: 'Ausschließlich für private Entwürfe ohne Freigabe.',
      },
      {
        id: 'b',
        text: 'Wenn ein Team gemeinsam an Informationen, Dateien, Seiten und KI-Ergebnissen arbeitet.',
      },
      {
        id: 'c',
        text: 'Nur für einmalige, kurze Fragen ohne Dateibezug.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Copilot Workspaces sind auf Team-First-Zusammenarbeit ausgelegt und bündeln geteilte Dateien, Seiten und Kontext.',
    recommendedLabId: 'lab-3-team-workspace',
    sourceId: 'ms-support-copilot',
  },
  {
    id: 'q3',
    type: 'single',
    topic: 'Notizbücher & Workspaces',
    question: 'Wie hängen Copilot-Notizbücher und Copilot Workspaces zusammen?',
    options: [
      {
        id: 'a',
        text: 'Copilot-Notizbücher werden von Microsoft zu Copilot Workspaces weiterentwickelt.',
      },
      {
        id: 'b',
        text: 'Notizbücher ersetzen künftig alle Copilot-Projekte.',
      },
      {
        id: 'c',
        text: 'Beide Produkte haben keinerlei Verbindung zueinander.',
      },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Microsoft entwickelt Copilot-Notizbücher zu Copilot Workspaces weiter; bestehende Inhalte und Freigaben bleiben dabei erhalten.',
    recommendedLabId: 'lab-2-notebook-knowledge',
    sourceId: 'ms-support-copilot',
  },
  {
    id: 'q4',
    type: 'single',
    topic: 'Copilot Cowork',
    question: 'Welche Rolle spielt Copilot Cowork im Microsoft 365 Copilot-Ökosystem?',
    options: [
      {
        id: 'a',
        text: 'Es ist ein reines Design-Werkzeug für PowerPoint-Folien.',
      },
      {
        id: 'b',
        text: 'Es ist ein agentenbasiertes System, das mehrstufige Aufgaben plant und nach Nutzerfreigabe ausführt.',
      },
      {
        id: 'c',
        text: 'Es ersetzt SharePoint-Berechtigungen.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Copilot Cowork geht über reine Textvorschläge hinaus, plant mehrstufige Workflows und führt Aktionen mit menschlicher Genehmigung aus.',
    recommendedLabId: 'lab-1-personal-project',
    sourceId: 'ms-techcommunity-copilot',
  },
  {
    id: 'q5',
    type: 'multiple',
    topic: 'Copilot-Projekte',
    question: 'Welche Elemente bündelt ein Copilot-Projekt typischerweise? (Mehrere Antworten möglich)',
    options: [
      { id: 'a', text: 'Zugehörige Chats und Aufgaben' },
      { id: 'b', text: 'Referenzdateien als Projektkontext' },
      { id: 'c', text: 'Projektspezifische Anweisungen' },
      { id: 'd', text: 'Automatische öffentliche Veröffentlichung im gesamten Unternehmen' },
    ],
    correctOptionIds: ['a', 'b', 'c'],
    explanation:
      'Ein Copilot-Projekt bündelt Chats, Aufgaben, Outputs, Referenzdateien und Projektanweisungen – bleibt aber privat.',
    recommendedLabId: 'lab-1-personal-project',
    sourceId: 'ms-support-copilot',
  },
  {
    id: 'q6',
    type: 'scenario',
    topic: 'Hybrider Workflow',
    scenario:
      'Du entwickelst ein neues Onboarding-Konzept. In den ersten zwei Wochen möchtest du ungestört allein recherchieren und Strukturideen testen. Danach soll das HR-Team gemeinsam am finalen Dokument weiterarbeiten.',
    question: 'Welcher Ansatz ist hier fachlich am sinnvollsten?',
    options: [
      {
        id: 'a',
        text: 'Erst allein im Copilot-Projekt entwickeln, dann das Ergebnis in einen Copilot Workspace überführen.',
      },
      {
        id: 'b',
        text: 'Sofort alles unstrukturiert in einzelnen, unverbundenen Chats erledigen.',
      },
      {
        id: 'c',
        text: 'Ein privates Projekt anlegen und das Passwort mit dem Team teilen.',
      },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Die Kombination aus privatem Copilot-Projekt für die Vorentwicklung und anschließendem Team-Workspace verbindet Fokus mit Zusammenarbeit.',
    recommendedLabId: 'lab-4-combine-project-workspace',
    sourceId: 'ms-support-copilot',
  },
  {
    id: 'q7',
    type: 'single',
    topic: 'Einschränkungen & Quellenkritik',
    question:
      'Im Dezember 2026 berichten einzelne Nutzer über Probleme beim Start neuer Chats in Copilot-Projekten. Wie ist das einzuordnen?',
    options: [
      {
        id: 'a',
        text: 'Als unbestätigter Nutzerbericht, solange keine offizielle Bestätigung von Microsoft vorliegt.',
      },
      {
        id: 'b',
        text: 'Als dauerhaft bestätigter Totalausfall aller Copilot-Funktionen.',
      },
      {
        id: 'c',
        text: 'Als Beweis dafür, dass Copilot-Projekte abgeschaltet wurden.',
      },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Nutzerberichte ohne offizielle Microsoft-Bestätigung müssen klar als „Nicht verifiziert“ gekennzeichnet und dürfen nicht als allgemeiner Softwarefehler dargestellt werden.',
    recommendedLabId: 'lab-1-personal-project',
    sourceId: 'community-projects-chat-limitation',
  },
  {
    id: 'q8',
    type: 'multiple',
    topic: 'Voraussetzungen',
    question: 'Welche Voraussetzungen sind für Copilot Workspaces laut Microsoft-Dokumentation relevant? (Mehrere Antworten möglich)',
    options: [
      { id: 'a', text: 'Qualifizierte Microsoft Copilot- oder Copilot-Chat-Lizenz' },
      { id: 'b', text: 'SharePoint- bzw. OneDrive-Dienstplan im Tenant' },
      { id: 'c', text: 'Ein privates Facebook-Konto' },
    ],
    correctOptionIds: ['a', 'b'],
    explanation:
      'Workspaces setzen eine berechtigte Microsoft-Copilot-Lizenz sowie zugrunde liegende SharePoint-/OneDrive-Dienste voraus.',
    recommendedLabId: 'lab-3-team-workspace',
    sourceId: 'ms-learn-copilot',
  },
  {
    id: 'q9',
    type: 'scenario',
    topic: 'Wiederkehrende Aufgaben',
    scenario:
      'Jeden Monat erstellt euer 3-köpfiges Controlling-Team gemeinsam einen Kommentar zu den Monatszahlen. Bei Urlaub übernimmt eine Kollegin nahtlos.',
    question: 'Welches Werkzeug passt am besten?',
    options: [
      {
        id: 'a',
        text: 'Ein Copilot Workspace für das Controlling-Team.',
      },
      {
        id: 'b',
        text: 'Ein privates Copilot-Projekt auf dem Account einer einzelnen Person.',
      },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Da mehrere Personen und eine Urlaubsvertretung direkt auf denselben Kontext zugreifen müssen, ist ein Copilot Workspace erforderlich.',
    recommendedLabId: 'lab-5-recurring-task-selection',
    sourceId: 'ms-support-copilot',
  },
  {
    id: 'q10',
    type: 'single',
    topic: 'Projektanweisungen',
    question: 'Was bewirken eigene Projektanweisungen in einem Copilot-Projekt?',
    options: [
      {
        id: 'a',
        text: 'Sie legen projektbezogene Regeln (z. B. Stil, Format) fest und haben Vorrang vor globalen Vorgaben.',
      },
      {
        id: 'b',
        text: 'Sie löschen automatisch alle alten Dateien in OneDrive.',
      },
      {
        id: 'c',
        text: 'Sie sind nur für Administratoren sichtbar.',
      },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Projektanweisungen steuern das Antwortverhalten gezielt für das jeweilige Projekt und überschreiben globale Anweisungen.',
    recommendedLabId: 'lab-1-personal-project',
    sourceId: 'ms-support-copilot',
  },
  {
    id: 'q11',
    type: 'single',
    topic: 'Datenschutz & Governance',
    question: 'Welche Sicherheitsregeln gelten in Copilot Workspaces?',
    options: [
      {
        id: 'a',
        text: 'Die regulären Microsoft 365 Sicherheits-, Compliance- und Berechtigungskontrollen.',
      },
      {
        id: 'b',
        text: 'Alle Inhalte sind automatisch öffentlich im Internet abrufbar.',
      },
      {
        id: 'c',
        text: 'Es gibt keinerlei Berechtigungskonzept.',
      },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Copilot Workspaces unterliegen den standardmäßigen Microsoft 365 Sicherheits- und Governance-Richtlinien.',
    recommendedLabId: 'lab-3-team-workspace',
    sourceId: 'ms-learn-copilot',
  },
  {
    id: 'q12',
    type: 'single',
    topic: 'Quellenarbeit',
    question: 'Was ist ein wesentlicher Vorteil der quellenorientierten Wissensarbeit (Notizbuch / Workspace)?',
    options: [
      {
        id: 'a',
        text: 'Copilot stützt seine Antworten gezielt auf die von dir ausgewählten und kuratierten Materialien.',
      },
      {
        id: 'b',
        text: 'Es werden keine Quellen mehr benötigt, da Copilot alles frei erfindet.',
      },
      {
        id: 'c',
        text: 'Es können nur reine Textdateien ohne Formatierung genutzt werden.',
      },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Durch die gezielte Auswahl von Dokumenten, Links und Notizen arbeitet Copilot präzise auf Basis deiner kuratierten Quellen.',
    recommendedLabId: 'lab-2-notebook-knowledge',
    sourceId: 'ms-support-copilot',
  },
  {
    id: 'q13',
    type: 'single',
    topic: 'Prompting',
    question: 'Welche Bestandteile machen einen wirkungsvollen Copilot-Prompt typischerweise aus?',
    options: [
      { id: 'a', text: 'Klares Ziel, relevanter Kontext, gewünschtes Format und ggf. Zielgruppe/Tonalität.' },
      { id: 'b', text: 'Möglichst nur ein einzelnes Stichwort ohne Zusammenhang.' },
      { id: 'c', text: 'Möglichst viele unzusammenhängende Aufgaben in einem einzigen Satz.' },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Je klarer Ziel, Kontext, Format und Tonalität formuliert sind, desto treffsicherer und direkt nutzbarer wird das Ergebnis.',
    recommendedLabId: 'lab-1-personal-project',
    sourceId: 'ms-support-copilot',
  },
  {
    id: 'q14',
    type: 'single',
    topic: 'Grounding & Faktenprüfung',
    question: 'Was bedeutet „Grounding“ im Zusammenhang mit Microsoft 365 Copilot?',
    options: [
      { id: 'a', text: 'Copilot stützt seine Antwort gezielt auf deinen zugelassenen Arbeitskontext (z. B. ausgewählte Dateien, E-Mails, Meetings).' },
      { id: 'b', text: 'Copilot speichert alle Prompts öffentlich für alle Internetnutzer.' },
      { id: 'c', text: 'Copilot schaltet die Internetverbindung des Rechners ab.' },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Grounding verankert die KI-Antwort in realen, für dich berechtigten Arbeitsdaten statt in reinem Allgemeinwissen.',
    recommendedLabId: 'lab-2-notebook-knowledge',
    sourceId: 'ms-learn-copilot',
  },
  {
    id: 'q15',
    type: 'single',
    topic: 'Halluzinationen & Faktenprüfung',
    question: 'Wie solltest du mit Zahlen, Fakten oder Zitaten umgehen, die Copilot generiert hat?',
    options: [
      { id: 'a', text: 'Vor der Weitergabe anhand der verlinkten Originalquellen kurz gegenprüfen.' },
      { id: 'b', text: 'Blind übernehmen, da Sprachmodelle niemals Fehler machen.' },
      { id: 'c', text: 'Grundsätzlich alle KI-Ergebnisse löschen.' },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Sprachmodelle können trotz Grounding Fehler machen oder Zusammenhänge verkürzen – eine kurze Faktenprüfung bleibt Pflicht.',
    recommendedLabId: 'lab-2-notebook-knowledge',
    sourceId: 'ms-learn-copilot',
  },
  {
    id: 'q16',
    type: 'scenario',
    topic: 'Teams & Meetingtranskripte',
    scenario:
      'Du konntest an einem 60-minütigen Projektmeeting nicht teilnehmen. Eine Aufzeichnung mit Transkript liegt vor.',
    question: 'Wie nutzt du Copilot hier am sinnvollsten?',
    options: [
      { id: 'a', text: 'Entscheidungen, offene Aufgaben mit Verantwortlichen und offene Fragen gezielt aus dem Transkript zusammenfassen lassen und kurz gegenprüfen.' },
      { id: 'b', text: 'Ein neues leeres Word-Dokument ohne Bezug zum Meeting öffnen.' },
      { id: 'c', text: 'Das Transkript manuell Wort für Wort abtippen.' },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Copilot kann Meetingtranskripte strukturiert nach Beschlüssen und To-dos auswerten; kritische Punkte sollten anschließend kurz verifiziert werden.',
    recommendedLabId: 'lab-3-team-workspace',
    sourceId: 'ms-support-copilot',
  },
  {
    id: 'q17',
    type: 'single',
    topic: 'KI-Agenten & Agent Builder',
    question: 'Wann lohnt sich ein eigener KI-Agent (z. B. über den Agent Builder) im Vergleich zu einem einzelnen Chat?',
    options: [
      { id: 'a', text: 'Wenn eine wiederkehrende Aufgabe feste Regeln, eine definierte Rolle und bestimmte Wissensquellen benötigt.' },
      { id: 'b', text: 'Nur für eine einmalige kurze Rechtschreibprüfung.' },
      { id: 'c', text: 'Wenn man gar keine Wissensquellen oder Regeln hat.' },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Agenten bündeln feste Anweisungen und Wissensquellen für wiederkehrende Aufgaben, sodass nicht jedes Mal neu gepromptet werden muss.',
    recommendedLabId: 'lab-5-recurring-task-selection',
    sourceId: 'ms-learn-copilot',
  },
  {
    id: 'q18',
    type: 'single',
    topic: 'Datenschutz & Berechtigungen',
    question: 'Auf welche Unternehmensdaten kann Microsoft 365 Copilot für dich zugreifen?',
    options: [
      { id: 'a', text: 'Nur auf Inhalte, für die du selbst bereits die entsprechenden Microsoft-365-Berechtigungen besitzt.' },
      { id: 'b', text: 'Auf alle vertraulichen Gehalts- und Personaldaten des gesamten Unternehmens.' },
      { id: 'c', text: 'Auf private Daten anderer Kolleginnen ohne Freigabe.' },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Copilot respektiert strikt deine bestehenden Microsoft-365-Berechtigungen (SharePoint, OneDrive, Exchange, Teams).',
    recommendedLabId: 'lab-3-team-workspace',
    sourceId: 'ms-learn-copilot',
  },
  {
    id: 'q19',
    type: 'multiple',
    topic: 'Prompt-Optimierung',
    question: 'Welche Maßnahmen verbessern ein unbefriedigendes Copilot-Ergebnis? (Mehrere Antworten möglich)',
    options: [
      { id: 'a', text: 'Das gewünschte Ausgabeformat konkret vorgeben (z. B. Tabelle oder 5 Bulletpoints).' },
      { id: 'b', text: 'Passende Referenzdateien als Kontext verknüpfen.' },
      { id: 'c', text: 'Im selben Chat gezielt nachschärfen (iteratives Prompting).' },
      { id: 'd', text: 'Denselben unklaren Ein-Wort-Prompt zehnmal unverändert absenden.' },
    ],
    correctOptionIds: ['a', 'b', 'c'],
    explanation:
      'Konkretes Format, passender Kontext und gezieltes Nachschärfen im Dialog führen schnell zu deutlich besseren Ergebnissen.',
    recommendedLabId: 'lab-1-personal-project',
    sourceId: 'ms-support-copilot',
  },
  {
    id: 'q20',
    type: 'scenario',
    topic: 'Werkzeugwahl',
    scenario:
      'Du möchtest über mehrere Wochen hinweg eigene Prompt-Ideen, Referenzdateien und persönliche Zwischenergebnisse sammeln, ohne dass jemand anderes mitliest.',
    question: 'Welcher Bereich ist dafür vorgesehen?',
    options: [
      { id: 'a', text: 'Ein persönliches Copilot-Projekt.' },
      { id: 'b', text: 'Ein unternehmensweit freigegebener Team-Workspace.' },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Copilot-Projekte sind standardmäßig privat für den Ersteller und ideal für fortlaufende Einzelarbeit.',
    recommendedLabId: 'lab-1-personal-project',
    sourceId: 'ms-support-copilot',
  },
];
