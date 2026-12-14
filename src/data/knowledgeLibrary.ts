import type { KnowledgeModule } from '../types/domain';

export const KNOWLEDGE_MODULES: KnowledgeModule[] = [
  {
    id: 'KIKA-019',
    title: 'Grundlagen KI-Agenten',
    category: 'KI-Agenten und Automatisierung',
    level: 'Einsteiger',
    estimatedMinutes: 12,
    learningObjective:
      'Verstehen, was KI-Agenten sind, wie sie sich von einfachen Chat-Anfragen unterscheiden und für welche Aufgaben sie geeignet sind.',
    explanation:
      'Ein KI-Agent ist ein KI-gestützter Helfer für eine bestimmte Aufgabe. Er arbeitet nach festgelegten Anweisungen und kann zusätzliche Informationen oder Werkzeuge verwenden. Ein einfacher Chat beantwortet einzelne Fragen. Ein Agent kann dagegen für eine wiederkehrende Aufgabe eingerichtet werden und dabei festgelegte Arbeitsschritte berücksichtigen. Manche Agenten beantworten ausschließlich Fragen zu bereitgestelltem Wissen, andere können mit geeigneten Werkzeugen auch Aktionen ausführen. Ein Agent arbeitet nicht automatisch fehlerfrei oder vollständig selbstständig.',
    keyTakeaways: [
      'Ein Agent verfolgt eine definierte Aufgabe.',
      'Anweisungen legen fest, wie der Agent arbeiten soll.',
      'Wissensquellen liefern zusätzliche Informationen.',
      'Werkzeuge können bestimmte Aktionen ermöglichen.',
      'Nicht jeder Agent kann selbstständig Aktionen ausführen.',
      'Menschen bleiben für die Kontrolle wichtiger Ergebnisse verantwortlich.',
    ],
    practicalExample: {
      title: 'Ein Agent für Microsoft-Zertifizierungen',
      origin: 'kika_demonstration',
      description:
        'In einer praktischen Vorführung wurde ein Agent erstellt, der beim Lernen für Microsoft-Zertifizierungen unterstützen soll.',
      workflow: [
        'Das Lernziel wird beschrieben.',
        'Der Agent erhält passende Anweisungen.',
        'Geeignete Lernressourcen werden berücksichtigt.',
        'Der Agent soll Lernpläne und Übungsfragen unterstützen.',
        'Die Ergebnisse werden überprüft.',
      ],
      learningValue:
        'Das Beispiel zeigt, wie aus einem allgemeinen KI-Chat ein spezialisierter Lernhelfer werden kann.',
    },
    exercise: {
      title: 'Erkenne geeignete Agentenaufgaben',
      origin: 'didactic_new',
      instructions: [
        'Betrachte drei Aufgaben: eine einzelne Übersetzung, eine tägliche Nachrichtenübersicht und die wiederkehrende Vorbereitung eines Meetings.',
        'Entscheide, welche Aufgaben sich besonders für einen Agenten eignen.',
        'Beschreibe für eine geeignete Aufgabe das Ziel.',
        'Notiere die benötigten Informationen.',
        'Lege fest, wie das Ergebnis aussehen soll.',
      ],
      expectedResult:
        'Eine strukturierte Aufgabenbeschreibung mit Ziel, Eingaben, Arbeitsschritten und Ausgabeformat. Wiederkehrende Aufgaben werden als besonders geeignete Agentenkandidaten erkannt.',
    },
    knowledgeQuestions: [
      {
        question: 'Was unterscheidet einen KI-Agenten von einer einfachen Chat-Anfrage?',
        options: [
          'Ein Agent arbeitet grundsätzlich ohne menschliche Kontrolle.',
          'Ein Agent kann für eine bestimmte Aufgabe mit wiederverwendbaren Anweisungen eingerichtet werden.',
          'Ein Agent benötigt immer eine eigene Datenbank.',
          'Ein Agent liefert grundsätzlich richtige Antworten.',
        ],
        correctIndex: 1,
        explanation:
          'Agenten können wiederverwendbare Anweisungen, Wissensquellen und Werkzeuge für eine bestimmte Aufgabe kombinieren.',
      },
      {
        question: 'Welche Aufgabe eignet sich besonders für einen Agenten?',
        options: [
          'Eine einmalige Frage nach der Bedeutung eines Wortes.',
          'Eine spontane Begrüßung.',
          'Eine regelmäßig wiederkehrende Meetingvorbereitung.',
          'Eine einzelne Kopfrechnung.',
        ],
        correctIndex: 2,
        explanation:
          'Wiederkehrende Aufgaben mit ähnlichen Abläufen eignen sich besonders gut für spezialisierte Agenten.',
      },
      {
        question: 'Was benötigt ein Agent, um eine Aktion in einem anderen System auszuführen?',
        options: [
          'Geeignete Werkzeuge und die erforderlichen Berechtigungen.',
          'Nur einen besonders langen Prompt.',
          'Immer uneingeschränkte Administratorrechte.',
          'Grundsätzlich keine zusätzliche Konfiguration.',
        ],
        correctIndex: 0,
        explanation:
          'Aktionen benötigen passende technische Funktionen und Berechtigungen.',
      },
    ],
    commonErrors: [
      'Agenten mit vollständig autonomen Systemen gleichsetzen.',
      'Unklare Ziele formulieren.',
      'Unnötig viele Wissensquellen hinzufügen.',
      'Ergebnisse ungeprüft übernehmen.',
      'Annehmen, dass jeder Agent dieselben Aktionen ausführen kann.',
    ],
    limitations: [
      'Funktionen hängen von Produkt, Lizenz und Konfiguration ab.',
      'Ein Agent kann falsche Informationen erzeugen.',
      'Ein Agent kann nur auf zugängliche Informationen zugreifen.',
      'Nicht alle Agenten unterstützen Aktionen.',
      'Autonome Abläufe benötigen geeignete Sicherheitsmaßnahmen.',
    ],
    publicLearningResources: [
      {
        title: 'Erstellen von Agents im Agent Builder',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/de-de/microsoft-365/copilot/extensibility/agent-builder-build-agents',
      },
      {
        title: 'Erstellen eines neuen Agents in Copilot Studio',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/build-new-agent',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes:
      'Die Grundprinzipien sind durch öffentliche Microsoft-Dokumentation gestützt.',
    practicalBenefit:
      'Du erkennst sofort, bei welchen wiederkehrenden Routineaufgaben sich ein eigener Agent lohnt – statt jedes Mal denselben langen Prompt neu zu tippen.',
    whereToStart:
      'Öffne in deinem Browser copilot.cloud.microsoft (oder die M365 Copilot App in Teams) und schau links in der Leiste nach „Agents“ bzw. „Agent erstellen“.',
    tipsAndTricks: [
      'Faustregel für den Start: Wenn du denselben Prompt öfter als 3-mal pro Woche benutzt, lohnt sich ein eigener Agent.',
      'Beginne immer mit einer klar abgegrenzten Aufgabe (z. B. nur Meeting-Vorbereitung), nicht mit einem „Alleskönner“.',
      'Notiere vor dem Bauen 3 Dinge: Was bekommt der Agent als Input? Welche Regeln gelten? Wie soll das Ergebnis aussehen?',
    ],
  },
  {
    id: 'KIKA-020',
    title: 'Eigene Agenten mit Agent Builder erstellen',
    category: 'Agentenentwicklung',
    level: 'Fortgeschritten',
    estimatedMinutes: 15,
    learningObjective:
      'Einen einfachen Agenten planen, seine Anweisungen entwickeln und ihn mit Agent Builder konfigurieren.',
    explanation:
      'Agent Builder ist eine Funktion von Microsoft 365 Copilot, mit der sich eigene Agenten erstellen lassen. Ein Agent kann über eine Beschreibung in natürlicher Sprache oder über die manuelle Konfiguration aufgebaut werden. Entscheidend ist nicht, möglichst viele Anweisungen zu schreiben, sondern Ziel, benötigte Informationen, Arbeitsschritte und Ausgabeformat klar zu beschreiben. Ein guter Weg ist, die Anforderungen zunächst gemeinsam mit Copilot per Rückfragen zu entwickeln und danach als vollständige Arbeitsanweisung zu übernehmen.',
    keyTakeaways: [
      'Vor der Erstellung muss das Ziel eindeutig sein.',
      'Komplexe Aufgaben sollten in verständliche Schritte zerlegt werden.',
      'Copilot kann durch gezielte Rückfragen bei der Anforderungsaufnahme helfen.',
      'Agent Builder unterstützt natürliche Sprache und manuelle Konfiguration.',
      'Wissensquellen sollten zur Aufgabe passen.',
      'Ein Test mit bekanntem Ergebnis ist vor der Nutzung sinnvoll.',
    ],
    practicalExample: {
      title: 'Meetingvorbereitung mit einem eigenen Agenten',
      origin: 'kika_demonstration',
      description:
        'In einem Workshop wurde gezeigt, wie ein Agent für die wiederkehrende Vorbereitung von Meetings entwickelt werden kann.',
      workflow: [
        'Die wiederkehrenden Vorbereitungsschritte werden gesammelt.',
        'Das gewünschte Ergebnis wird festgelegt.',
        'Copilot stellt Rückfragen zur Aufgabe.',
        'Die Antworten werden zu einer Arbeitsanweisung zusammengeführt.',
        'Der vollständige Prompt wird in Agent Builder übernommen.',
        'Der Agent wird mit einem bekannten Beispiel getestet.',
      ],
      expectedOutput: [
        'Kurze Meetingagenda',
        'Wichtige Gesprächsthemen',
        'Offene Fragen',
        'Hinweise auf fehlende Informationen',
      ],
      learningValue:
        'Die Vorführung zeigt, dass die Entwicklung eines guten Agenten mit der Klärung des Arbeitsprozesses beginnt.',
    },
    exercise: {
      title: 'Entwickle einen Meetingvorbereitungsagenten',
      origin: 'didactic_new',
      instructions: [
        'Öffne Microsoft 365 Copilot.',
        'Beschreibe eine wiederkehrende Meetingvorbereitung.',
        'Bitte Copilot, dir nacheinander Fragen zur Aufgabe zu stellen.',
        'Beantworte die Fragen mit erfundenen Beispieldaten.',
        'Lass Copilot das verstandene Ziel zusammenfassen und korrigiere Missverständnisse.',
        'Lass eine vollständige Agentenanweisung erstellen und übernimm sie in Agent Builder.',
        'Teste ihn mit einer erfundenen Meetingbeschreibung.',
      ],
      examplePrompt:
        'Hilf mir, einen Agenten für die Vorbereitung wiederkehrender Meetings zu entwickeln. Stelle mir nacheinander Fragen, bis Ziel, Eingaben, Arbeitsschritte und Ausgabeformat eindeutig beschrieben sind. Fasse dein Verständnis zusammen, bevor du die vollständige Agentenanweisung erstellst.',
      expectedResult:
        'Ein Agentenentwurf, der aus einer erfundenen Meetingbeschreibung eine kurze Agenda, wichtige Gesprächsthemen und offene Fragen erstellt.',
    },
    knowledgeQuestions: [
      {
        question: 'Was sollte vor der Erstellung eines Agenten geklärt werden?',
        options: [
          'Nur der Name des Agenten.',
          'Nur die gewünschte Farbe der Oberfläche.',
          'Ziel, Eingaben, Regeln und Ausgabeformat.',
          'Möglichst viele technische Fachbegriffe.',
        ],
        correctIndex: 2,
        explanation:
          'Ein Agent benötigt eine verständliche Beschreibung seiner Aufgabe und des erwarteten Ergebnisses.',
      },
      {
        question: 'Wie kann Copilot bei der Entwicklung einer Agentenanweisung helfen?',
        options: [
          'Durch gezielte Rückfragen und Zusammenfassungen.',
          'Durch automatische Garantie fehlerfreier Ergebnisse.',
          'Durch Umgehung fehlender Berechtigungen.',
          'Durch vollständigen Verzicht auf Tests.',
        ],
        correctIndex: 0,
        explanation:
          'Ein geführtes Gespräch hilft, Anforderungen schrittweise zu klären.',
      },
      {
        question: 'Welche Aussage zu Wissensquellen ist richtig?',
        options: [
          'Jeder Agent benötigt mindestens zehn Dokumente.',
          'Wissensquellen sollten zur Aufgabe passen.',
          'Alle verfügbaren Dateien müssen eingebunden werden.',
          'Wissensquellen machen eine Ergebnisprüfung überflüssig.',
        ],
        correctIndex: 1,
        explanation:
          'Geeignete Wissensquellen unterstützen die Aufgabe. Unnötige oder ungeeignete Quellen können die Qualität beeinträchtigen.',
      },
    ],
    commonErrors: [
      'Direkt mit der technischen Erstellung beginnen, ohne das Ziel zu klären.',
      'Zu viele Aufgaben in einem Agenten kombinieren.',
      'Unklare Ausgabeformate verwenden.',
      'Den ersten Prompt als endgültige Version betrachten.',
      'Automatische Verbesserungsvorschläge ungeprüft übernehmen.',
      'Den Agenten ohne Test einsetzen.',
    ],
    limitations: [
      'Agent Builder ist abhängig von der verfügbaren Microsoft-365-Umgebung.',
      'Nicht jede Wissensquelle ist in jeder Konfiguration verfügbar.',
      'Berechtigungen begrenzen den Datenzugriff.',
      'Automatisch erzeugte Anweisungen müssen kontrolliert werden.',
      'Oberflächen und Funktionen können sich ändern.',
    ],
    publicLearningResources: [
      {
        title: 'Erstellen von Agents im Agent Builder',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/de-de/microsoft-365/copilot/extensibility/agent-builder-build-agents',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes:
      'Die Interviewmethode ist eine Workshop-Empfehlung; konkrete Oberflächenschritte sind vor Veröffentlichung erneut zu prüfen.',
    practicalBenefit:
      'In 10 Minuten steht dein erster eigener Spezial-Assistent ohne eine einzige Zeile Code – inklusive fester Quellen und einheitlichem Ausgabeformat.',
    whereToStart:
      'Gehe auf copilot.cloud.microsoft → links auf „Agents“ → „Agent erstellen“. Wähle zum Starten den Reiter „Beschreiben“ (Interview per Chat) oder „Konfigurieren“ für direkte Felder.',
    tipsAndTricks: [
      'Nutze die Interview-Methode: Lass dir von Copilot 5 Rückfragen stellen, statt sofort eine riesige Systemanweisung selbst zu schreiben.',
      'Lege maximal 3–5 gezielte SharePoint-Dokumente als Wissensquelle fest – weniger, aber saubere Quellen liefern deutlich präzisere Antworten.',
      'Schreibe eine explizite Verbots-Regel in die Anweisung: „Erfinde keine Fristen oder Namen; kennzeichne fehlende Infos als [offen].“',
    ],
  },
  {
    id: 'KIKA-027',
    title: 'KI-Agenten systematisch testen und verbessern',
    category: 'Qualitätssicherung',
    level: 'Fortgeschritten',
    estimatedMinutes: 15,
    learningObjective:
      'Agentenantworten anhand überprüfbarer Testfälle bewerten und Änderungen nachvollziehbar testen.',
    explanation:
      'Ein Agent kann flüssig schreiben und dennoch Fehler machen. Deshalb werden vor der Nutzung erwartete Ergebnisse festgelegt. Testfälle sollten normale Aufgaben, fehlende Informationen und Grenzfälle enthalten. Nach einer Änderung wird derselbe Test erneut ausgeführt. Zusätzliche Fälle prüfen, ob eine Korrektur neue Fehler verursacht. Ein erfolgreicher Test ist keine Garantie für alle künftigen Antworten.',
    keyTakeaways: [
      'Vor dem Test ein Soll-Ergebnis festlegen.',
      'Fehler und Abweichungen dokumentieren.',
      'Keine Fristen oder Zuständigkeiten erfinden lassen.',
      'Nur gezielte Änderungen vornehmen.',
      'Nach jeder Änderung erneut testen.',
    ],
    practicalExample: {
      title: 'Meetingvorbereitungsagent prüfen',
      origin: 'kika_demonstration',
      description:
        'Eine wiederkehrende Meetingvorbereitung wurde mit einem bekannten Fall getestet; unpassende Anweisungen wurden in der Entwicklungsunterhaltung korrigiert.',
      workflow: [
        'Aufgabe und erwartetes Ergebnis festlegen.',
        'Agentenantwort mit dem bekannten Ergebnis vergleichen.',
        'Fehlende Bestandteile notieren.',
        'Vollständige Anweisung gezielt überarbeiten.',
        'Erneut testen.',
      ],
      learningValue:
        'Die Vorführung verdeutlicht den Nutzen einer nachvollziehbaren und schrittweisen Verbesserung.',
    },
    exercise: {
      title: 'Drei Testfälle für einen Aufgabenagenten',
      origin: 'didactic_new',
      instructions: [
        'Fall 1: Bitte sende den Bericht bis Freitag.',
        'Fall 2: Der Bericht wurde gestern versendet.',
        'Fall 3: Wir sollten irgendwann den Bericht prüfen.',
        'Vergleiche Aufgabenstatus und Fristen mit dem Text.',
        'Korrigiere die Anweisung und teste alle Fälle erneut.',
      ],
      examplePrompt:
        'Erkenne nur ausdrücklich vereinbarte Aufgaben. Gib Aufgabe, Status, Frist und Beleg an. Kennzeichne unbekannte Angaben; erfinde nichts.',
      expectedResult:
        'Fall 1: Aufforderung mit Frist Freitag; Fall 2: erledigter Vorgang, keine neue Aufgabe; Fall 3: unverbindlicher Vorschlag ohne Frist.',
    },
    knowledgeQuestions: [
      {
        question: 'Warum ein bekanntes Soll-Ergebnis?',
        options: [
          'Für kürzere Antworten',
          'Zum objektiven Vergleich',
          'Für neue Berechtigungen',
          'Damit keine Tests mehr nötig sind',
        ],
        correctIndex: 1,
        explanation: 'Ein Soll-Ergebnis macht Abweichungen sichtbar.',
      },
      {
        question: 'Was folgt nach einer Promptänderung?',
        options: [
          'Sofortige Freigabe',
          'Löschen der Tests',
          'Erneutes Testen',
          'Keine weitere Kontrolle',
        ],
        correctIndex: 2,
        explanation: 'Regressionstests prüfen auch bereits funktionierende Fälle.',
      },
      {
        question: 'Wie mit unbekannter Frist umgehen?',
        options: [
          'Erfinden',
          'Immer morgen einsetzen',
          'Weglassen ohne Hinweis',
          'Als unbekannt kennzeichnen',
        ],
        correctIndex: 3,
        explanation: 'Fehlende Fakten dürfen nicht ergänzt werden.',
      },
    ],
    commonErrors: [
      'Nur einen Testfall nutzen.',
      'Sprachstil mit sachlicher Richtigkeit verwechseln.',
      'Mehrere Änderungen ohne Dokumentation durchführen.',
    ],
    limitations: [
      'Antworten können zwischen Läufen variieren.',
      'Tests decken nicht alle Fälle ab.',
      'Erweiterte Bewertungsfunktionen sind lizenzabhängig.',
    ],
    publicLearningResources: [
      {
        title: 'Agent in Copilot Studio testen',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-test-bot',
      },
      {
        title: 'Microsoft Copilot im Arbeitsalltag',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/what-you-can-do-with-microsoft-copilot',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes:
      'Die Testmethode ist belegt; konkrete Produktoberflächen sind vor Freigabe zu prüfen.',
    practicalBenefit:
      'Du vermeidest peinliche KI-Fehler im Team, weil du deinen Agenten vor der Freigabe an 3 kniffligen Testfällen prüfst statt blind auf den ersten guten Eindruck zu vertrauen.',
    whereToStart:
      'Öffne deinen Agenten im Agent Builder (rechts im Vorschau-Chat „Testen“) oder in Copilot Studio im Bereich „Test your agent“.',
    tipsAndTricks: [
      'Teste immer 3 Fälle: 1) Normalfall, 2) Fall mit fehlender Info (z. B. ohne Datum), 3) Unverbindlicher Vorschlag statt echter Aufgabe.',
      'Ändere nach einem Fehler immer nur EINE Regel in der Anweisung und teste danach alle 3 Fälle erneut (Regressionstest).',
      'Lege dir eine kleine Textdatei mit deinen 3–5 Standard-Testprompts an, damit du nach jeder Änderung vergleichen kannst.',
    ],
  },
  {
    id: 'KIKA-022',
    title: 'Skills und Plugins verstehen und einsetzen',
    category: 'Wiederverwendbare KI-Arbeitsabläufe',
    level: 'Fortgeschritten',
    estimatedMinutes: 15,
    learningObjective:
      'Verstehen, was Skills und Plugins sind, beide Konzepte unterscheiden und geeignete wiederkehrende Aufgaben für Skills identifizieren.',
    explanation:
      'Ein Skill ist eine wiederverwendbare Anleitung für eine bestimmte Aufgabe – wie ein Kochrezept, das Schritte und erwartetes Ergebnis beschreibt und neben Anweisungen auch unterstützende Dateien oder Skripte enthalten kann. Ein Plugin ist ein installierbares Erweiterungspaket, das zusätzliche Fähigkeiten wie Skills, Werkzeuge oder Agenten bereitstellt. Die konkrete Verfügbarkeit unterscheidet sich je nach Produkt, Lizenz und Freischaltung.',
    keyTakeaways: [
      'Skills beschreiben wiederverwendbare Arbeitsabläufe.',
      'Ein Skill kann Anweisungen und zusätzliche Ressourcen enthalten.',
      'Plugins können mehrere Fähigkeiten in einem Paket bereitstellen.',
      'Skills und Plugins sind nicht grundsätzlich dasselbe.',
      'Skills eignen sich besonders für wiederkehrende Aufgaben (z. B. Tabellen formatieren).',
      'Neue Skills sollten zunächst mit ungefährlichen Testdaten ausprobiert werden.',
    ],
    practicalExample: {
      title: 'Eine Excel-Tabelle automatisch aufbereiten',
      origin: 'kika_demonstration',
      description:
        'In einer praktischen Vorführung wurde eine unformatierte Tabelle mithilfe einer Copilot-Erweiterung analysiert und übersichtlich formatiert.',
      workflow: [
        'Eine unformatierte Beispieltabelle wird geöffnet.',
        'Eine verfügbare Erweiterung wird ausgewählt.',
        'Copilot analysiert die Tabellenstruktur.',
        'Die Tabelle erhält eine übersichtlichere Darstellung.',
        'Zusätzliche Anforderungen wie Filter können formuliert werden.',
        'Die Änderungen werden kontrolliert.',
      ],
      expectedOutput: [
        'Übersichtlich formatierte Tabelle',
        'Erkennbare Spaltenüberschriften',
        'Einheitliche Darstellung',
        'Optional ergänzte Filter',
      ],
      learningValue:
        'Das Beispiel zeigt, wie wiederverwendbare KI-Funktionen bei der strukturierten Aufbereitung von Daten unterstützen können.',
    },
    exercise: {
      title: 'Entwickle einen wiederverwendbaren Formatierungsablauf',
      origin: 'didactic_new',
      instructions: [
        'Erstelle eine kleine Tabelle mit erfundenen Daten (Spalten: Artikel, Kategorie, Anzahl, Preis).',
        'Definiere ein einheitliches Format für Überschriften, Zahlen und Währungen.',
        'Beschreibe die Formatierung als wiederverwendbare Arbeitsanweisung.',
        'Erstelle damit einen eigenen Skill (oder nutze die Anweisung als normalen Copilot-Prompt).',
        'Teste den Ablauf mit einer zweiten Beispieltabelle und kontrolliere, dass Zahlen unverändert bleiben.',
      ],
      examplePrompt:
        'Formatiere die bereitgestellte Tabelle nach folgenden Regeln: Überschriften deutlich hervorheben, Zahlen rechtsbündig darstellen, Preise als Eurobeträge formatieren und eine übersichtliche Tabellenstruktur herstellen. Verändere keine ursprünglichen Werte. Ergänze keine erfundenen Daten. Melde, welche Änderungen vorgenommen wurden.',
      expectedResult:
        'Eine wiederverwendbare Arbeitsanweisung, mit der unterschiedliche Tabellen nach denselben Regeln aufbereitet werden können.',
    },
    knowledgeQuestions: [
      {
        question: 'Was beschreibt ein Skill?',
        options: [
          'Ein neues Benutzerkonto',
          'Eine wiederverwendbare Anleitung für eine bestimmte Aufgabe',
          'Eine zusätzliche Festplatte',
          'Eine automatische Administratorberechtigung',
        ],
        correctIndex: 1,
        explanation:
          'Ein Skill enthält wiederverwendbare Anweisungen und kann zusätzliche Ressourcen für die Aufgabe bereitstellen.',
      },
      {
        question: 'Was ist ein Plugin?',
        options: [
          'Ausschließlich eine Formatvorlage',
          'Ein automatisch erzeugtes Passwort',
          'Ein installierbares Paket mit zusätzlichen Fähigkeiten',
          'Ein Ersatz für sämtliche Microsoft-Anwendungen',
        ],
        correctIndex: 2,
        explanation:
          'Plugins können verschiedene Fähigkeiten bündeln, beispielsweise Skills, Werkzeuge oder Agenten.',
      },
      {
        question: 'Was sollte vor dem Einsatz eines unbekannten Skills passieren?',
        options: [
          'Den Skill sofort auf wichtigen Originaldateien verwenden',
          'Alle Sicherheitsprüfungen deaktivieren',
          'Dem Ergebnis grundsätzlich vertrauen',
          'Den Skill mit ungefährlichen Beispieldaten testen',
        ],
        correctIndex: 3,
        explanation:
          'Ein Test mit ungefährlichen Daten hilft, unerwartete Änderungen und Fehler zu erkennen.',
      },
    ],
    commonErrors: [
      'Skills und Plugins vollständig gleichsetzen.',
      'Automatische Skill-Auswahl in jeder Anwendung voraussetzen.',
      'Unbekannte Skills ohne vorherige Prüfung verwenden.',
      'Wichtige Originaldateien ohne Sicherung bearbeiten.',
      'Automatisch veränderte Daten ungeprüft übernehmen.',
    ],
    limitations: [
      'Die Unterstützung von Skills unterscheidet sich zwischen Microsoft-Anwendungen.',
      'Nicht alle Funktionen stehen mit jeder Lizenz zur Verfügung.',
      'Automatische Skill-Auswahl ist abhängig von der jeweiligen Umgebung.',
      'Plugins können zusätzliche Berechtigungen benötigen.',
    ],
    publicLearningResources: [
      {
        title: 'Skills als Plugin-Funktionen',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/de-de/plugins/plugin-type-skills',
      },
      {
        title: 'Skills für Microsoft 365 Copilot Chat entwickeln',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/de-de/plugins/build-copilot-chat-skills',
      },
      {
        title: 'Skills erstellen oder wiederverwenden',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/de-de/plugins/build-reuse-skills',
      },
      {
        title: 'Microsoft 365 Copilot Plugins verstehen',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/plugins/overview',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes:
      'Grundlagen von Skills und Plugins sind öffentlich dokumentiert; Verfügbarkeit variiert je nach Zielumgebung.',
    practicalBenefit:
      'Wiederkehrende Standardarbeiten (z. B. Export-Tabellen bereinigen oder Berichte formatieren) laufen im gesamten Team nach demselben Qualitätsstandard.',
    whereToStart:
      'In Excel (Datei in OneDrive/SharePoint gespeichert, Daten als Tabelle formatiert) oder in Copilot Chat über das Plugin-/Erweiterungs-Menü (sofern vom IT-Admin freigegeben).',
    tipsAndTricks: [
      'Drücke in Excel zuerst Strg+T („Als Tabelle formatieren“), bevor du Copilot startest – sonst erkennt Copilot die Spaltenstruktur oft nicht sauber.',
      'Teste neue Formatierungs-Skills oder Plugins grundsätzlich zuerst an einer Kopie mit Testdaten, nie direkt an der einzigen Originaldatei.',
      'Wenn ein Plugin im Firmen-Tenant nicht sichtbar ist, liegt das meist an der Admin-Freigabe im M365 Admin Center.',
    ],
  },
  {
    id: 'KIKA-012',
    title: 'Microsoft Teams: Meetings planen und vorbereiten',
    category: 'Teams und Zusammenarbeit',
    level: 'Einsteiger',
    estimatedMinutes: 12,
    learningObjective:
      'Ein Teams-Meeting sinnvoll vorbereiten, eine Agenda festlegen und wichtige Meetingoptionen einschließlich KI-Unterstützung bewusst auswählen.',
    explanation:
      'Microsoft Teams unterstützt die Planung, Durchführung und Nachbereitung von Besprechungen. Eine gute Agenda beschreibt nicht nur Gesprächsthemen, sondern auch das Ziel der Besprechung. Über die Meetingoptionen lassen sich Rollen, Zugriffsregeln sowie Optionen für Aufzeichnung, Transkription und Copilot steuern. KI-Funktionen unterstützen bei der Dokumentation, ersetzen aber weder eine gute Vorbereitung noch die Prüfung der Ergebnisse. Vor Aufzeichnungen oder Transkripten müssen die geltenden Datenschutz- und Organisationsregeln berücksichtigt werden.',
    keyTakeaways: [
      'Ein Meeting sollte ein klares Ziel besitzen.',
      'Eine Agenda hilft, Gespräche zu strukturieren.',
      'Meetingoptionen beeinflussen Zugriff und Zusammenarbeit.',
      'Teilnehmer sollten frühzeitig über geplante Aufzeichnungen oder Transkriptionen informiert werden.',
      'Facilitator kann bei Notizen und der Strukturierung von Besprechungen unterstützen.',
      'KI-generierte Ergebnisse müssen kontrolliert werden.',
    ],
    practicalExample: {
      title: 'Ein strukturiertes Teams-Meeting vorbereiten',
      origin: 'kika_demonstration',
      description:
        'In einer praktischen Teams-Vorführung wurde gezeigt, wie Besprechungen vorbereitet und Agenda sowie Notizen innerhalb des Meetingkontexts genutzt werden können.',
      workflow: [
        'Ein geplanter Teams-Termin wird geöffnet.',
        'Die Agenda wird mit mehreren Gesprächsthemen ergänzt.',
        'Das Ziel des Meetings wird beschrieben.',
        'Zusätzliche Notizen werden vorbereitet.',
        'Die Möglichkeiten zur Dokumentation von Aufgaben werden betrachtet.',
        'Die Rolle des Facilitators bei KI-generierten Besprechungsnotizen wird erläutert.',
      ],
      expectedOutput: [
        'Strukturierte Meetingagenda',
        'Klares Besprechungsziel',
        'Vorbereitete Notizstruktur',
        'Platz für Entscheidungen und Aufgaben',
      ],
      learningValue:
        'Die Demonstration zeigt, dass Teams für die strukturierte Zusammenarbeit vor, während und nach Meetings eingesetzt werden kann.',
    },
    exercise: {
      title: 'Plane ein fiktives Projektmeeting',
      origin: 'didactic_new',
      instructions: [
        'Stelle dir ein Projekt zur Einführung einer neuen internen Wissensdatenbank vor.',
        'Definiere ein konkretes Ziel für ein 30-minütiges Meeting.',
        'Erstelle eine Agenda mit drei Tagesordnungspunkten und je einem erwarteten Ergebnis.',
        'Prüfe in Teams die verfügbaren Meetingoptionen und formuliere einen kurzen Hinweis zur geplanten KI-Nutzung.',
        'Erstelle eine Vorlage für Entscheidungen und nächste Schritte (ohne echte Einladung zu versenden).',
      ],
      examplePrompt:
        'Hilf mir, ein fiktives 30-minütiges Projektmeeting vorzubereiten. Ziel ist die Planung einer neuen Wissensdatenbank. Erstelle eine Agenda mit drei Punkten, passenden Zeitfenstern und einem erwarteten Ergebnis pro Punkt. Ergänze eine kurze Vorlage für Entscheidungen und Aufgaben. Verwende keine echten Personen oder Unternehmensdaten.',
      expectedResult:
        'Eine vollständige Meetingvorbereitung mit Ziel, Agenda, Zeitplanung, erwarteten Ergebnissen und einer einfachen Dokumentationsstruktur.',
    },
    knowledgeQuestions: [
      {
        question: 'Was gehört zu einer guten Meetingagenda?',
        options: [
          'Nur eine möglichst lange Themenliste',
          'Gesprächsthemen und erwartete Ergebnisse',
          'Ausschließlich die Namen der Teilnehmer',
          'Nur der technische Einwahllink',
        ],
        correctIndex: 1,
        explanation:
          'Eine gute Agenda beschreibt, worüber gesprochen werden soll und welches Ergebnis erwartet wird.',
      },
      {
        question: 'Warum sollten Meetingoptionen vor einer Besprechung geprüft werden?',
        options: [
          'Damit alle Teilnehmer automatisch Administratorrechte erhalten',
          'Damit Teams grundsätzlich jede Besprechung aufzeichnet',
          'Damit Zugriffsrechte, Rollen und benötigte Funktionen passend eingerichtet werden',
          'Damit keine Agenda mehr benötigt wird',
        ],
        correctIndex: 2,
        explanation:
          'Meetingoptionen steuern wichtige Rahmenbedingungen der Besprechung.',
      },
      {
        question: 'Was ist bei der geplanten Nutzung einer Transkription wichtig?',
        options: [
          'Die geltenden Regeln prüfen und die Teilnehmer angemessen informieren',
          'Die Transkription grundsätzlich heimlich aktivieren',
          'Alle Teilnehmerdaten öffentlich bereitstellen',
          'Auf die Prüfung der KI-Ergebnisse verzichten',
        ],
        correctIndex: 0,
        explanation:
          'Transkriptionen können personenbezogene Informationen enthalten. Deshalb sind Transparenz und die geltenden Datenschutzregeln wichtig.',
      },
    ],
    commonErrors: [
      'Meetings ohne klares Ziel planen.',
      'Eine Agenda ohne erwartete Ergebnisse erstellen.',
      'Meetingoptionen ungeprüft übernehmen.',
      'KI-Funktionen ohne vorherige Information aktivieren.',
      'KI-generierte Aufgaben ungeprüft als verbindlich behandeln.',
    ],
    limitations: [
      'Nicht alle Meetingfunktionen stehen in jeder Teams-Version zur Verfügung.',
      'Einige KI-Funktionen benötigen zusätzliche Lizenzen.',
      'Facilitator ist nicht für jede Meetingart verfügbar.',
      'Die Nutzung von Transkription und Aufzeichnung unterliegt geltenden Datenschutzregeln.',
    ],
    publicLearningResources: [
      {
        title: 'Microsoft Teams Videotraining',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/microsoft-teams-video-training-4f108e54-240b-4351-8084-b1089f0d21d7',
      },
      {
        title: 'Meetings in Outlook planen',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/schedule-a-meeting-or-event-in-outlook-5c9877bc-ab91-4a7c-99fb-b0b68d7ea94f',
      },
      {
        title: 'Facilitator in Microsoft Teams Meetings',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/facilitator-in-microsoft-teams-meetings-37657f91-39b5-40eb-9421-45141e3ce9f6',
      },
      {
        title: 'Microsoft Copilot in Teams nutzen',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/what-you-can-do-with-microsoft-copilot',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes:
      'Agenda- und Notizfunktionen sind durch öffentliche Microsoft-Support-Quellen gestützt.',
    practicalBenefit:
      'Meetings laufen fokussierter ab, weil Agenda, Zeitbudget und Vorab-Fragen schon vor dem Call stehen und alle Teilnehmenden vorbereitet erscheinen.',
    whereToStart:
      'Öffne Microsoft Teams → „Kalender“ → „Neue Besprechung“ (oder Outlook → „Neuer Termin“ mit Teams-Schalter) und bereite die Agenda vorab in Loop oder Copilot Chat vor.',
    tipsAndTricks: [
      'Füge in die Besprechungseinladung eine geteilte Loop-Agenda ein – so können alle schon vor dem Termin Themen ergänzen.',
      'Formuliere jeden Agendapunkt als Frage oder Ziel („Entscheidung: Budget Q3“ statt nur „Budget“).',
      'Lass dir in Copilot Chat aus der letzten Meeting-Mail automatisch die offene Punkteliste als Agenda-Entwurf vorschlagen.',
    ],
  },
  {
    id: 'KIKA-013',
    title: 'Meetingtranskripte mit Copilot sinnvoll auswerten',
    category: 'Teams und KI-gestützte Wissensarbeit',
    level: 'Fortgeschritten',
    estimatedMinutes: 15,
    learningObjective:
      'Verstehen, wie Teams-Transkripte entstehen, wie Copilot bei ihrer Auswertung unterstützt und wie Entscheidungen, Aufgaben und offene Fragen zuverlässig abgeleitet werden.',
    explanation:
      'Ein Meetingtranskript ist die schriftliche Wiedergabe gesprochener Beiträge. Im Unterschied zu Live-Untertiteln kann ein gespeichertes Transkript nach dem Meeting erneut verwendet werden. Copilot kann verfügbare Meetinginformationen analysieren, zusammenfassen und gezielt nach Entscheidungen, Aufgaben und offenen Fragen durchsuchen. Da automatische Transkripte Fehler bei Fachbegriffen oder der Sprecherzuordnung enthalten können, müssen wichtige Ergebnisse immer mit dem ursprünglichen Gesprächsinhalt verglichen werden.',
    keyTakeaways: [
      'Transkripte machen gesprochene Meetinginhalte schriftlich verfügbar.',
      'Live-Untertitel und gespeicherte Transkripte sind unterschiedliche Funktionen.',
      'Entscheidungen müssen von Vorschlägen unterschieden werden.',
      'Unbekannte Verantwortlichkeiten dürfen nicht erfunden werden.',
      'Wichtige Aussagen sollten mit Textstellen oder Zeitangaben belegt werden.',
      'KI-generierte Ergebnisse müssen fachlich überprüft werden.',
    ],
    practicalExample: {
      title: 'Ein Teams-Transkript aktivieren und auswerten',
      origin: 'kika_demonstration',
      description:
        'In einer praktischen Vorführung wurde die Transkriptionsfunktion während einer Teams-Besprechung aktiviert und als Grundlage für spätere Copilot-Fragen genutzt.',
      workflow: [
        'Eine Teams-Besprechung wird gestartet und die Transkriptionsfunktion aktiviert.',
        'Teams informiert die Teilnehmer über die Transkription.',
        'Gesprochene Beiträge werden automatisch in Text umgewandelt.',
        'Die verwendete Spracheinstellung wird überprüft.',
        'Das Transkript wird als Grundlage für gezielte Fragen genutzt und gegengeprüft.',
      ],
      expectedOutput: [
        'Schriftliche Wiedergabe des Gesprächs',
        'Grundlage für spätere Zusammenfassungen',
        'Möglichkeit zur Überprüfung wichtiger Aussagen',
      ],
      learningValue:
        'Die Demonstration verdeutlicht, wie ein Transkript die Nachbereitung erleichtert und warum die Qualität der Texterkennung wichtig ist.',
    },
    exercise: {
      title: 'Ein fiktives Meetingtranskript mit Copilot auswerten',
      origin: 'didactic_new',
      instructions: [
        'Kopiere den folgenden fiktiven Beispieltext in Copilot.',
        'Fordere eine strukturierte Auswertung nach Entscheidungen, Aufgaben und offenen Fragen mit Zeitangaben an.',
        'Vergleiche alle Ergebnisse mit dem Originaltext und korrigiere fehlende oder unklare Angaben.',
      ],
      sampleLines: [
        '00:00 Person A: Wir möchten nächsten Monat eine neue Wissenssammlung testen.',
        '00:20 Person B: Ich kann bis Freitag drei Beispielartikel vorbereiten.',
        '00:40 Person C: Wir sollten vorher noch klären, wer die Inhalte freigibt.',
        '01:00 Person A: Einverstanden. Wir testen zunächst mit drei Artikeln.',
        '01:20 Person B: Für die Freigabe haben wir noch keine verantwortliche Person festgelegt.',
      ],
      examplePrompt:
        'Analysiere ausschließlich das bereitgestellte fiktive Meetingtranskript. Erstelle drei Abschnitte: bestätigte Entscheidungen, eindeutig vereinbarte Aufgaben und offene Fragen. Nenne zu jedem Punkt die passende Zeitangabe. Unterscheide verbindliche Vereinbarungen von Angeboten und Vorschlägen. Erfinde keine Verantwortlichen oder Termine. Kennzeichne unklare Aussagen ausdrücklich.',
      expectedResult:
        'Bestätigte Entscheidung (Test mit drei Artikeln, 01:00) wird sauber von dem unverbindlichen Angebot (00:20) und den offenen Fragen (Freigabe-Zuständigkeit, 00:40/01:20) getrennt.',
    },
    knowledgeQuestions: [
      {
        question: 'Was unterscheidet ein gespeichertes Transkript von Live-Untertiteln?',
        options: [
          'Live-Untertitel sind grundsätzlich genauer.',
          'Ein gespeichertes Transkript kann nach dem Meeting erneut verwendet werden.',
          'Ein Transkript enthält grundsätzlich keine Fehler.',
          'Live-Untertitel werden immer dauerhaft gespeichert.',
        ],
        correctIndex: 1,
        explanation:
          'Ein gespeichertes Transkript kann abhängig von Berechtigungen und Einstellungen auch nach der Besprechung genutzt werden.',
      },
      {
        question: 'Warum sollten KI-generierte Meetingzusammenfassungen überprüft werden?',
        options: [
          'Weil Copilot grundsätzlich keine Meetings analysieren kann.',
          'Weil Transkripte ausschließlich aus Bildern bestehen.',
          'Weil Spracherkennung und KI-Auswertung Fehler enthalten können.',
          'Weil jede Zusammenfassung automatisch veröffentlicht wird.',
        ],
        correctIndex: 2,
        explanation:
          'Fehler in der Spracherkennung oder Interpretation können zu falschen Entscheidungen, Aufgaben oder Verantwortlichkeiten führen.',
      },
      {
        question: 'Wie sollte Copilot mit einer nicht eindeutig vereinbarten Aufgabe umgehen?',
        options: [
          'Eine verantwortliche Person erfinden.',
          'Die Aufgabe grundsätzlich löschen.',
          'Immer die organisierende Person als verantwortlich einsetzen.',
          'Die fehlende Verbindlichkeit ausdrücklich kennzeichnen.',
        ],
        correctIndex: 3,
        explanation:
          'Ein Vorschlag oder Angebot darf nicht automatisch als verbindlich vereinbarte Aufgabe dargestellt werden.',
      },
    ],
    commonErrors: [
      'Live-Untertitel mit gespeicherten Transkripten gleichsetzen.',
      'Vorschläge als bestätigte Entscheidungen dokumentieren.',
      'Nicht vereinbarte Verantwortlichkeiten oder Fristen ergänzen.',
      'KI-Zusammenfassungen ohne Quellenprüfung übernehmen.',
    ],
    limitations: [
      'Transkription kann durch organisatorische Richtlinien eingeschränkt sein.',
      'Audioqualität, Sprache und Fachbegriffe beeinflussen die Erkennungsqualität.',
      'Transkripte können personenbezogene oder vertrauliche Informationen enthalten.',
    ],
    publicLearningResources: [
      {
        title: 'Copilot in Microsoft 365 verwenden',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/what-you-can-do-with-microsoft-copilot',
      },
      {
        title: 'Aktuelle Funktionen von Copilot in Teams',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/latest-updates-in-copilot-for-teams',
      },
      {
        title: 'Identität in Teams-Untertiteln und Transkripten verbergen',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/hide-your-identity-in-meeting-captions-and-transcripts-in-microsoft-teams-a1095e1a-a2f0-453e-8101-eca76429ff04',
      },
      {
        title: 'Microsoft Teams Videotraining',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/microsoft-teams-video-training-4f108e54-240b-4351-8084-b1089f0d21d7',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes:
      'Transkriptions- und Auswertungsprinzipien sind durch Microsoft-Support-Quellen gestützt; Übung wurde neu entwickelt.',
    practicalBenefit:
      'Du sparst 20–30 Minuten Protokollarbeit nach jedem längeren Meeting und bekommst Beschlüsse, Aufgaben und offene Fragen sauber getrennt.',
    whereToStart:
      'Im laufenden Teams-Meeting: Oben auf „Weitere Aktionen (…)“ → „Aufzeichnen und transkribieren“ → „Transkription starten“. Nach dem Meeting im Chat-Reiter des Termins „Zusammenfassung / Copilot“ öffnen.',
    tipsAndTricks: [
      'Sage am Anfang des Meetings kurz an, dass transkribiert wird – Transparenz schafft Akzeptanz im Team.',
      'Wenn das Meeting auf Deutsch läuft, prüfe unter „Transkriptionseinstellungen“, ob die gesprochene Sprache auch auf Deutsch gestellt ist.',
      'Nutze den Prompt „Trenne streng in bestätigte Entscheidungen vs. unverbindliche Ideen“, sonst macht Copilot aus lockeren Vorschlägen schnell feste To-dos.',
    ],
  },
  {
    id: 'KIKA-014',
    title: 'Facilitator und Loop in Microsoft Teams',
    category: 'Zusammenarbeit',
    level: 'Fortgeschritten',
    estimatedMinutes: 15,
    learningObjective:
      'KI-generierte Besprechungsnotizen und gemeinsam bearbeitbare Inhalte unterscheiden und kritisch nutzen.',
    explanation:
      'Facilitator unterstützt Besprechungen mit KI-generierten Notizen, Themen und möglichen Folgeaufgaben. Loop bietet gemeinsam bearbeitbare Inhalte wie Agenda und Notizen. Die beiden Funktionen erfüllen unterschiedliche Aufgaben: automatische Unterstützung und gemeinsame Bearbeitung. Verfügbarkeit und Berechtigungen sind abhängig von der Umgebung. Aussagen der KI sind keine automatisch bestätigten Beschlüsse.',
    keyTakeaways: [
      'Facilitator unterstützt die Dokumentation.',
      'Loop ermöglicht gemeinsame Bearbeitung.',
      'Vorschläge von Beschlüssen trennen.',
      'Aufgaben vor der Übernahme bestätigen.',
      'Freigaben und Berechtigungen prüfen.',
    ],
    practicalExample: {
      title: 'KI-Notizen im Meeting',
      origin: 'kika_demonstration',
      description:
        'Die Nutzung von Facilitator für Zwischenstände und strukturierte Meetingnotizen wurde im Rahmen einer Besprechung sichtbar.',
      workflow: [
        'Agenda festlegen.',
        'Besprechung mit KI-Notizen begleiten.',
        'Erzeugte Zusammenfassung betrachten.',
        'Aufgaben und Entscheidungen prüfen.',
      ],
      learningValue:
        'Zeigt die klare Trennung zwischen automatischer KI-Unterstützung und gemeinsamer menschlicher Bearbeitung.',
    },
    exercise: {
      title: 'Fiktive Lernveranstaltung dokumentieren',
      origin: 'didactic_new',
      instructions: [
        'Lege die Bereiche Agenda, Entscheidungen, Aufgaben und offene Fragen an.',
        'Nutze erfundene Aussagen über eine 30-minütige Schulung.',
        'Unterscheide Angebote von verbindlichen Aufgaben.',
        'Prüfe bei vorhandener Funktion die gemeinsame Bearbeitung.',
      ],
      examplePrompt:
        'Strukturiere diese erfundenen Meetingnotizen. Kennzeichne Angebote, Vorschläge und bestätigte Entscheidungen getrennt. Ergänze keine Verantwortlichen oder Termine.',
      expectedResult:
        'Eine geordnete Notiz mit bestätigten Entscheidungen, offenen Fragen und ausdrücklich als unbestätigt markierten Angeboten.',
    },
    knowledgeQuestions: [
      {
        question: 'Was leistet Facilitator?',
        options: [
          'Er ersetzt alle Teilnehmer',
          'Er unterstützt mit KI-Notizen',
          'Er vergibt Administratorrechte',
          'Er veröffentlicht Meetings',
        ],
        correctIndex: 1,
        explanation: 'Facilitator unterstützt, ersetzt aber keine menschliche Entscheidung.',
      },
      {
        question: 'Wofür dient Loop?',
        options: [
          'Nur Video',
          'Nur Lizenzverwaltung',
          'Gemeinsame Bearbeitung',
          'Nur Aufzeichnung',
        ],
        correctIndex: 2,
        explanation: 'Loop-Inhalte lassen sich gemeinsam bearbeiten.',
      },
      {
        question: 'Was gilt für KI-Aufgaben?',
        options: [
          'Immer verbindlich',
          'Immer falsch',
          'Immer automatisch zuweisen',
          'Vereinbarung prüfen',
        ],
        correctIndex: 3,
        explanation: 'Eine erkannte Aufgabe kann nur ein Vorschlag sein.',
      },
    ],
    commonErrors: [
      'KI-Notizen ungeprüft übernehmen.',
      'Loop und Facilitator gleichsetzen.',
      'Berechtigungen ignorieren.',
    ],
    limitations: [
      'Nicht jede Besprechung unterstützt Facilitator.',
      'KI-Notizen können unvollständig sein.',
      'Freigabe und Lizenz bestimmen die Funktionen.',
    ],
    publicLearningResources: [
      {
        title: 'Facilitator in Teams-Besprechungen',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/facilitator-in-microsoft-teams-meetings-37657f91-39b5-40eb-9421-45141e3ce9f6',
      },
      {
        title: 'Zusammenarbeit mit Copilot-Agenten',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/video-use-agents-in-microsoft-365-copilot',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes:
      'Die inhaltliche Unterscheidung ist belastbar; konkrete Loop-Integration vor Veröffentlichung prüfen.',
    practicalBenefit:
      'Protokolle veralten nicht mehr als statische Word-Datei, sondern leben direkt im Meeting-Chat als synchronisierte Loop-Aufgabenliste weiter.',
    whereToStart:
      'Im Teams-Meeting über das „Notizen“-Panel (Loop-Besprechungsnotizen) oder über „Copilot / Facilitator“ im Meeting-Header (sofern im Tenant ausgerollt).',
    tipsAndTricks: [
      'Weise Aufgaben in Loop direkt mit `@Name` zu – die Aufgabe synchronisiert sich automatisch mit Microsoft Planner / To Do der Person.',
      'Prüfe am Meeting-Ende 60 Sekunden lang gemeinsam die erkannten To-dos auf dem geteilten Bildschirm, bevor alle auflegen.',
      'Wenn Facilitator noch nicht ausgerollt ist, kannst du denselben Effekt mit dem Loop-Notizen-Tab + anschließendem Copilot-Recap erreichen.',
    ],
  },
  {
    id: 'KIKA-016',
    title: 'Copilot-Notizbücher zur Wissensarbeit',
    category: 'Wissensorganisation',
    level: 'Fortgeschritten',
    estimatedMinutes: 15,
    learningObjective:
      'Ein thematisches Copilot-Notizbuch mit geeigneten Referenzen planen und Antworten quellenbewusst prüfen.',
    explanation:
      'Copilot-Notizbücher bündeln Referenzen zu einer abgegrenzten Aufgabe. Statt den Kontext bei jeder Frage neu zu erklären, können Nutzende passende Quellen hinzufügen und im Themenzusammenhang befragen. Ein Notizbuch ist kein Ersatz für die Qualitätskontrolle. Besonders beim Teilen ist Vorsicht nötig: Die Freigabe kann auch Zugriffe auf verknüpfte Inhalte betreffen.',
    keyTakeaways: [
      'Thema und Zweck vorab festlegen.',
      'Nur relevante Referenzen aufnehmen.',
      'Fragen konkret auf die Quellen beziehen.',
      'Quellen und Ergebnisse prüfen.',
      'Freigaben vor dem Teilen kontrollieren.',
    ],
    practicalExample: {
      title: 'Thematisches Recherche-Notizbuch',
      origin: 'kika_demonstration',
      description:
        'In einer Sitzung wurden Notizbücher als dauerhaft fokussierter Arbeitsbereich mit Referenzen und möglichen Präsentationsaufgaben erläutert.',
      workflow: [
        'Ein Thema auswählen.',
        'Referenzen zusammenstellen.',
        'Gezielte Fragen stellen.',
        'Ergebnis mit den Quellen vergleichen.',
        'Freigabefolgen besprechen.',
      ],
      learningValue:
        'Zeigt, wie fokussierte Quellenarbeit wiederkehrende Kontext-Erklärungen erspart.',
    },
    exercise: {
      title: 'Notizbuch für ein fiktives Lernprojekt',
      origin: 'didactic_new',
      instructions: [
        'Erfinde drei kurze Textquellen zu einem Schulungsthema.',
        'Ordne die Quellen einem einzigen Lernziel zu.',
        'Lege, sofern verfügbar, ein Notizbuch mit diesen Referenzen an.',
        'Frage nach Gemeinsamkeiten und Widersprüchen.',
        'Prüfe jede Antwort gegen die drei Texte.',
      ],
      examplePrompt:
        'Nutze ausschließlich die bereitgestellten drei Beispielquellen. Fasse fünf Kernaussagen zusammen, nenne die zugehörige Quelle und markiere Widersprüche.',
      expectedResult:
        'Eine quellenbezogene Zusammenfassung mit erkennbaren Lücken und ohne erfundene Fakten.',
    },
    knowledgeQuestions: [
      {
        question: 'Wozu dient ein Notizbuch?',
        options: [
          'Für beliebige unverbundene Fragen',
          'Zum Bündeln thematischer Referenzen',
          'Für automatische Administratorrechte',
          'Nur als Kalender',
        ],
        correctIndex: 1,
        explanation: 'Ein Notizbuch hält Quellen zu einem Thema zusammen.',
      },
      {
        question: 'Was ist vor dem Teilen wichtig?',
        options: [
          'Alle Quellen entfernen',
          'Alle Links veröffentlichen',
          'Zugriffsrechte prüfen',
          'Ergebnisse ungeprüft übernehmen',
        ],
        correctIndex: 2,
        explanation: 'Teilen kann den Zugriff auf Referenzen beeinflussen.',
      },
      {
        question: 'Was bei Quellenwiderspruch?',
        options: [
          'Eine Version erfinden',
          'Den Widerspruch ignorieren',
          'Immer die längere Quelle wählen',
          'Widerspruch kenntlich machen',
        ],
        correctIndex: 3,
        explanation: 'Abweichungen müssen sichtbar bleiben.',
      },
    ],
    commonErrors: [
      'Zu viele unpassende Quellen sammeln.',
      'Notizbuch und OneNote gleichsetzen.',
      'Verknüpfte Inhalte ohne Freigabeprüfung teilen.',
    ],
    limitations: [
      'Unterstützte Referenztypen variieren.',
      'Geteilte Notizbücher können verknüpfte Dateiberechtigungen beeinflussen.',
      'KI kann Quellen falsch zusammenfassen.',
    ],
    publicLearningResources: [
      {
        title: 'Berechtigungen von Copilot-Notizbüchern',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/microsoft-365/loop/cpcn-permission?view=o365-worldwide',
      },
      {
        title: 'Microsoft Copilot: Funktionen',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/what-you-can-do-with-microsoft-copilot',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes:
      'Der Fokus auf Referenzen und Freigaben ist belegt. Einzelne Importformate und Oberflächen sind vor Freigabe zu prüfen.',
    practicalBenefit:
      'Statt 10 Dokumente einzeln zu durchsuchen, bündelst du alle Projektquellen an einem Ort und stellst gezielte Rückfragen nur auf dieser Basis.',
    whereToStart:
      'Öffne copilot.cloud.microsoft → links in der Navigation „Notizbücher“ (bzw. „Workspaces“, je nach Rollout-Stand) → „Neues Notizbuch“ und füge deine Referenzdateien hinzu.',
    tipsAndTricks: [
      'Hänge gezielt nur die 5–10 wirklich relevanten Dateien an – veraltete Entwürfe „v1_alt“ vorher aussortieren, sonst zitiert Copilot sie mit.',
      'Schreibe in deinen Prompt: „Beziehe dich ausschließlich auf die hinterlegten Quellen und nenne zu jeder Aussage den Dateinamen.“',
      'Nutze die erzeugten Antworten direkt als „Copilot Page“, wenn du mit Kolleginnen gemeinsam weiterarbeiten willst.',
    ],
  },
  {
    id: 'KIKA-026',
    title: 'Whiteboard mit Copilot',
    category: 'Visuelle Zusammenarbeit',
    level: 'Einsteiger',
    estimatedMinutes: 12,
    learningObjective:
      'Ideen auf einem digitalen Whiteboard sammeln, thematisch ordnen und KI-Zusammenfassungen kritisch prüfen.',
    explanation:
      'Microsoft Whiteboard bietet eine gemeinsame Fläche für Ideen, Haftnotizen und Gruppenarbeit. In unterstützten Umgebungen kann Copilot bei der Ordnung und Zusammenfassung von Ideen helfen. Die Zuordnung ist ein Vorschlag: Ähnliche Formulierungen müssen nicht dasselbe bedeuten. Bei paralleler Bearbeitung sind unbeabsichtigte Änderungen möglich.',
    keyTakeaways: [
      'Ideen zunächst einzeln sammeln.',
      'Gemeinsam Themenbereiche bilden.',
      'KI-Gruppierungen prüfen.',
      'Änderungen bei vielen Beteiligten koordinieren.',
      'Keine sensiblen Inhalte in öffentliche Boards schreiben.',
    ],
    practicalExample: {
      title: 'Ideen auf einem Whiteboard sortieren',
      origin: 'kika_demonstration',
      description:
        'Eine praktische Vorführung zeigte Haftnotizen, gemeinsames Bearbeiten und das KI-gestützte Gruppieren ähnlicher Inhalte.',
      workflow: [
        'Haftnotizen anlegen.',
        'Mehrere Beiträge gemeinsam betrachten.',
        'Ähnliche Ideen gruppieren lassen.',
        'Sortierung kontrollieren.',
        'Unbeabsichtigte Änderungen erkennen.',
      ],
      learningValue:
        'Hilft Teams beim strukturierten Sortieren großer Ideensammlungen unter menschlicher Kontrolle.',
    },
    exercise: {
      title: 'Ideen für eine fiktive Veranstaltung sammeln',
      origin: 'didactic_new',
      instructions: [
        'Schreibe sechs Ideen für eine öffentliche Lernveranstaltung auf Haftnotizen.',
        'Ordne sie den Bereichen Inhalt, Organisation und Technik zu.',
        'Prüfe eine KI-Gruppierung, falls verfügbar.',
        'Korrigiere falsch zugeordnete Ideen.',
      ],
      examplePrompt:
        'Fasse die folgenden sechs erfundenen Ideen in maximal drei Themenclustern zusammen. Nenne zu jedem Cluster die zugehörigen Originalideen und erfinde keine weiteren.',
      expectedResult:
        'Drei nachvollziehbare Themencluster mit vollständig erhaltenen sechs Ideen.',
    },
    knowledgeQuestions: [
      {
        question: 'Was ist ein Whiteboard?',
        options: [
          'Ein Passwortmanager',
          'Eine gemeinsame Ideenfläche',
          'Eine Datenbankpflicht',
          'Ein Transkript',
        ],
        correctIndex: 1,
        explanation: 'Whiteboard unterstützt visuelle Zusammenarbeit.',
      },
      {
        question: 'Wie mit KI-Clustern umgehen?',
        options: [
          'Immer übernehmen',
          'Alle Ideen löschen',
          'Zuordnung prüfen',
          'Nur eine Gruppe erlauben',
        ],
        correctIndex: 2,
        explanation: 'KI kann ähnliche Begriffe falsch zusammenfassen.',
      },
      {
        question: 'Was hilft bei vielen Beteiligten?',
        options: [
          'Ohne Regeln löschen',
          'Alle Zugriffe öffentlich machen',
          'Nur KI schreiben lassen',
          'Bearbeitungsregeln vereinbaren',
        ],
        correctIndex: 3,
        explanation: 'Absprachen verringern unbeabsichtigte Änderungen.',
      },
    ],
    commonErrors: [
      'Unbeabsichtigt fremde Haftnotizen verändern.',
      'KI-Cluster ungeprüft akzeptieren.',
      'Unklare Zugriffsrechte.',
    ],
    limitations: [
      'Copilot-Funktionen im Whiteboard sind nicht überall verfügbar.',
      'Gemeinsame Bearbeitung kann Änderungen überlagern.',
      'Die verlinkte allgemeine Teams-Ressource belegt nicht die konkrete Whiteboard-Copilot-Funktion.',
    ],
    publicLearningResources: [
      {
        title: 'Microsoft Teams Videotraining',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/microsoft-teams-video-training-4f108e54-240b-4351-8084-b1089f0d21d7',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes:
      'Whiteboard-Demonstration ist belegt; ein spezifischer öffentlich verifizierter Microsoft-Link zur Copilot-Whiteboard-Funktion fehlt noch.',
    practicalBenefit:
      'Unordentliche Brainstorming-Zettel aus Workshops werden in Sekunden geclustert und als strukturierte Zusammenfassung weiterverarbeitet.',
    whereToStart:
      'In Microsoft Teams (Meeting → „Freigeben“ → „Microsoft Whiteboard“) oder in der Whiteboard-App über das Copilot-Symbol (Glitzer-Icon) in der Werkzeugleiste.',
    tipsAndTricks: [
      'Lass zuerst alle Teilnehmenden 5 Minuten still Notizen kleben – erst danach Copilot zum „Kategorisieren / Clustern“ einsetzen.',
      'Überprüfe die vorgeschlagenen Cluster-Überschriften gemeinsam im Team; KI fasst manchmal zwei gegensätzliche Ideen unter einem Oberbegriff zusammen.',
      'Exportiere das geclusterte Ergebnis anschließend als Loop-Komponente oder Text-Zusammenfassung ins Protokoll.',
    ],
  },
  {
    id: 'KIKA-006',
    title: 'Grundlagen des Promptings',
    category: 'KI-Grundlagen',
    level: 'Einsteiger',
    estimatedMinutes: 12,
    learningObjective:
      'Einen verständlichen Prompt mit Aufgabe, Kontext, Regeln und Ausgabeformat schreiben.',
    explanation:
      'Ein Prompt ist die Anweisung oder Frage an eine KI. Ein guter Prompt beschreibt, was erreicht werden soll, welche Informationen gelten und wie das Ergebnis aussehen soll. Eine Rolle oder Zielgruppe kann helfen, die Sprache anzupassen. Mehr Text bedeutet nicht automatisch bessere Ergebnisse. Entscheidend sind klare, widerspruchsfreie Anforderungen.',
    keyTakeaways: [
      'Aufgabe klar formulieren.',
      'Relevanten Kontext nennen.',
      'Ausgabeformat festlegen.',
      'Grenzen und fehlende Daten ansprechen.',
      'Ergebnisse überprüfen.',
    ],
    practicalExample: {
      title: 'Von einer vagen Aufgabe zur konkreten Anweisung',
      origin: 'kika_demonstration',
      description:
        'Im Lernformat wurde erläutert, dass eine bloße Rollenbeschreibung für einen Arbeitsagenten nicht genügt; Ziel, Quellen, Regeln und Ausgabe gehören dazu.',
      workflow: [
        'Vage Aufgabenstellung formulieren.',
        'Ziel und Kontext ergänzen.',
        'Ausgabeformat definieren.',
        'Antwort vergleichen.',
      ],
      learningValue:
        'Zeigt, wie präzise Strukturvorgaben sofort zu deutlich nutzbareren Antworten führen.',
    },
    exercise: {
      title: 'Zwei Prompts vergleichen',
      origin: 'didactic_new',
      instructions: [
        'Prompt A: Schreibe etwas über Lernen.',
        'Prompt B: Erstelle fünf einfache Lerntipps für Berufseinsteiger, je ein Satz, ohne Fachbegriffe.',
        'Vergleiche Verständlichkeit und Zielbezug.',
        'Verbessere Prompt A gezielt.',
      ],
      examplePrompt:
        'Erstelle fünf kurze Lerntipps für Einsteiger in die Arbeit mit KI. Nutze einfache Sprache, je einen Satz pro Tipp und keine unbelegten Produktbehauptungen.',
      expectedResult:
        'Fünf verständliche, zielgruppengerechte Tipps ohne unnötige Zusätze.',
    },
    knowledgeQuestions: [
      {
        question: 'Was ist ein Prompt?',
        options: [
          'Ein Dateiformat',
          'Eine KI-Anweisung',
          'Ein Kalender',
          'Eine Lizenz',
        ],
        correctIndex: 1,
        explanation: 'Ein Prompt beschreibt die gewünschte Aufgabe.',
      },
      {
        question: 'Welche Angabe verbessert die Zielgenauigkeit?',
        options: [
          'Nur mehr Wörter',
          'Nur ein Emoji',
          'Kontext und Ausgabeformat',
          'Keine Regeln',
        ],
        correctIndex: 2,
        explanation: 'Kontext und Form helfen bei der Ausrichtung.',
      },
      {
        question: 'Was tun bei fehlenden Fakten?',
        options: [
          'Raten',
          'Ignorieren',
          'Fakten erfinden',
          'Lücke kennzeichnen',
        ],
        correctIndex: 3,
        explanation: 'Unbekannte Angaben sollen erkennbar bleiben.',
      },
    ],
    commonErrors: [
      'Zu vage formulieren.',
      'Widersprüchliche Regeln geben.',
      'Antwort ungeprüft übernehmen.',
    ],
    limitations: [
      'Auch klare Prompts verhindern Fehler nicht vollständig.',
      'Unzureichende Quellen bleiben ein Problem.',
      'Produktfunktionen unterscheiden sich nach Lizenz.',
    ],
    publicLearningResources: [
      {
        title: 'Microsoft Copilot: Möglichkeiten',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/what-you-can-do-with-microsoft-copilot',
      },
      {
        title: 'Prompts mit einem Team teilen',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/learn-about-copilot-prompts/sharing-prompts-with-a-team',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes: 'Das Grundprinzip ist belegt; die Übungen wurden neu entwickelt.',
    practicalBenefit:
      'Schon mit einer klaren 4-teiligen Prompt-Struktur (Ziel, Kontext, Quelle, Format) sparst du 2–3 Nachbesserungsrunden pro Aufgabe.',
    whereToStart:
      'Öffne copilot.cloud.microsoft (oder den Copilot-Seitenbereich in Word/Outlook) und starte einen neuen Chat.',
    tipsAndTricks: [
      'Nutze die GCFE-Formel von Microsoft: Goal (Was?) + Context (Für wen?) + Source (Worauf basierend? mit `/` Datei wählen) + Expectations (Welches Format?).',
      'Gib immer ein Längen- oder Format-Limit vor (z. B. „als Tabelle mit 3 Spalten“ oder „maximal 120 Wörter“).',
      'Wenn die erste Antwort nicht perfekt ist, starte NICHT neu, sondern steuere im selben Chat nach: „Kürze Punkt 2 und formuliere sachlicher.“',
    ],
  },
  {
    id: 'KIKA-007',
    title: 'Prompt-Optimierung',
    category: 'Prompting',
    level: 'Fortgeschritten',
    estimatedMinutes: 15,
    learningObjective:
      'Einen bestehenden Prompt schrittweise verbessern und Änderungen mit Testfällen nachvollziehen.',
    explanation:
      'Prompt-Optimierung ist ein wiederholbarer Prozess: Zuerst wird eine konkrete Schwäche erkannt. Dann wird die Anweisung angepasst und erneut mit derselben Aufgabe getestet. Eine separate Entwicklungsunterhaltung kann helfen, Anforderungen durch Rückfragen zu klären. Automatische Verbesserungsvorschläge sollten nicht blind übernommen werden, da sie wichtige Regeln verändern können.',
    keyTakeaways: [
      'Erst Ziel und Soll-Ausgabe klären.',
      'Nur erkennbare Schwächen verbessern.',
      'Rückfragen zur Anforderung nutzen.',
      'Versionen nachvollziehbar halten.',
      'Nach jeder Änderung vergleichen.',
    ],
    practicalExample: {
      title: 'Prompt im Interview-Modus entwickeln',
      origin: 'kika_demonstration',
      description:
        'In einem Workshop wurde eine Aufgabe durch schrittweise Rückfragen geklärt und die vollständige Anweisung anschließend gezielt überarbeitet.',
      workflow: [
        'Ziel erläutern.',
        'Rückfragen beantworten.',
        'Verständnis zusammenfassen lassen.',
        'Prompt vollständig ausgeben.',
        'Mit bekanntem Beispiel testen.',
        'Fehler gezielt korrigieren.',
      ],
      learningValue:
        'Zeigt, wie strukturierte Rückfragen zu klaren und wiederverwendbaren Prompts führen.',
    },
    exercise: {
      title: 'Einen ungenauen Prompt optimieren',
      origin: 'didactic_new',
      instructions: [
        'Beginne mit: Fasse diesen Text zusammen.',
        'Ergänze Zielgruppe, maximale Länge und feste Rubriken.',
        'Lege fest, dass keine Informationen erfunden werden.',
        'Teste beide Versionen mit demselben erfundenen Text.',
        'Dokumentiere den Unterschied.',
      ],
      examplePrompt:
        'Stelle mir höchstens fünf gezielte Fragen zu Ziel, Eingaben, Grenzen und Ausgabeformat. Fasse mein Ziel danach zusammen und erstelle einen vollständigen, kurzen Prompt. Erfinde keine fehlenden Anforderungen.',
      expectedResult:
        'Ein nachvollziehbar verbesserter Prompt mit eindeutigem Format und dokumentierten Testunterschieden.',
    },
    knowledgeQuestions: [
      {
        question: 'Was ist der erste Optimierungsschritt?',
        options: [
          'Zufällig umschreiben',
          'Schwäche und Soll-Ergebnis bestimmen',
          'Alle Regeln löschen',
          'Sofort veröffentlichen',
        ],
        correctIndex: 1,
        explanation: 'Ohne Ziel lässt sich Verbesserung nicht bewerten.',
      },
      {
        question: 'Was ist bei automatischen Vorschlägen wichtig?',
        options: [
          'Blind übernehmen',
          'Nie testen',
          'Mit ursprünglichen Regeln vergleichen',
          'Alle Versionen löschen',
        ],
        correctIndex: 2,
        explanation: 'Automatische Änderungen können wichtige Anforderungen entfernen.',
      },
      {
        question: 'Was ist ein guter Vergleich?',
        options: [
          'Verschiedene Texte und Ziele',
          'Nur den Stil bewerten',
          'Keine Erwartungen formulieren',
          'Gleicher Testfall vor und nach der Änderung',
        ],
        correctIndex: 3,
        explanation: 'Ein konstanter Testfall zeigt den Einfluss der Änderung.',
      },
    ],
    commonErrors: [
      'Zu viele Änderungen gleichzeitig.',
      'Alte Version überschreiben ohne Sicherung.',
      'Promptlänge mit Qualität gleichsetzen.',
    ],
    limitations: [
      'Optimierung garantiert keine korrekten Antworten.',
      'Modell und Kontext können Ergebnisse verändern.',
      'Feste Zeichenlimits sind produktabhängig und werden nicht pauschal behauptet.',
    ],
    publicLearningResources: [
      {
        title: 'Prompts speichern und teilen',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/learn-about-copilot-prompts/sharing-prompts-with-a-team',
      },
      {
        title: 'Microsoft Copilot im Überblick',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/what-you-can-do-with-microsoft-copilot',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes: 'Die iterative Methode ist durch Workshop-Zusammenfassungen belegt.',
    practicalBenefit:
      'Statt ewig an einem perfekten Prompt zu feilen, lässt du dir von Copilot gezielte Rückfragen stellen – ideal für komplexe Aufgaben.',
    whereToStart:
      'In copilot.cloud.microsoft oder in unserem Prompt-Baukasten. Starte mit einer kurzen Aufgabenidee und dem Zusatz „Stelle mir zuerst 5 Rückfragen“.',
    tipsAndTricks: [
      'Antworte auf die Rückfragen einfach mit knappen Stichworten („1: Geschäftsführung, 2: max. 1 Seite, 3: neutral“).',
      'Lass dir am Ende den finalen, optimierten Prompt als wiederverwendbare Vorlage ausgeben und speichere ihn in deiner Prompt-Bibliothek.',
      'Nutze in Copilot Chat das Stift-/Bearbeiten-Symbol am eigenen Prompt, um Varianten schnell zu testen.',
    ],
  },
  {
    id: 'KIKA-023',
    title: 'Datenschutz und Berechtigungen',
    category: 'Sicherheit und Verantwortung',
    level: 'Einsteiger',
    estimatedMinutes: 15,
    learningObjective:
      'Datenzugriff, Freigaben und Veröffentlichung bei Copilot bewusst prüfen.',
    explanation:
      'Microsoft Copilot berücksichtigt in Microsoft 365 die bestehenden Zugriffsberechtigungen. Das bedeutet nicht, dass jede vorhandene Freigabe richtig ist: Zu weit geteilte Inhalte können durch Copilot leichter auffindbar werden. Vor der Verarbeitung sind Klassifizierung, Zweck, Berechtigung und organisatorische Regeln zu prüfen. Für öffentliche Lernmaterialien werden nur selbst erstellte, unkritische Beispiele oder ausdrücklich freigegebene Inhalte verwendet.',
    keyTakeaways: [
      'Copilot ersetzt keine Berechtigungsprüfung.',
      'Zu breite Freigaben können Risiken verstärken.',
      'Nur benötigte Daten verwenden.',
      'Sensible Inhalte nicht öffentlich exportieren.',
      'Ergebnisse vor Weitergabe prüfen.',
    ],
    practicalExample: {
      title: 'Zugriff auf Agentenquellen begrenzen',
      origin: 'kika_demonstration',
      description:
        'Bei einer Agentenübung wurde erläutert, dass nur passende Datenbereiche aktiviert und Ergebnisse vor Folgeaktionen geprüft werden sollen.',
      workflow: [
        'Benötigte Informationsarten bestimmen.',
        'Zugriffe passend konfigurieren.',
        'Mit Testdaten prüfen.',
        'Ergebnis vor Weitergabe kontrollieren.',
      ],
      learningValue:
        'Schärft das Bewusstsein für das Minimalprinzip bei Datenquellen und Freigaben.',
    },
    exercise: {
      title: 'Öffentlich oder intern?',
      origin: 'didactic_new',
      instructions: [
        'Erstelle vier erfundene Informationsarten: allgemeiner Lerntipp, internes Protokoll, personenbezogene Liste, selbst erstellte Übung.',
        'Ordne jeder Art eine Freigabeentscheidung zu.',
        'Begründe, welche Inhalte öffentlich verwendet werden dürfen.',
        'Entferne vertrauliche Angaben aus einem Beispieltext.',
      ],
      examplePrompt:
        'Prüfe diese erfundenen Inhaltsarten für einen öffentlichen Lernkatalog. Kennzeichne öffentlich geeignet, nur intern oder Freigabe erforderlich. Begründe jede Einstufung kurz und entscheide bei Unsicherheit konservativ.',
      expectedResult:
        'Allgemeiner Lerntipp und selbst erstellte Übung sind grundsätzlich geeignet; interne Protokolle und personenbezogene Listen werden nicht veröffentlicht.',
    },
    knowledgeQuestions: [
      {
        question: 'Welche Daten kann Copilot im Arbeitskontext nutzen?',
        options: [
          'Immer alle Unternehmensdaten',
          'Daten im Rahmen bestehender Berechtigungen',
          'Nur öffentliche Webseiten',
          'Alle privaten Konten',
        ],
        correctIndex: 1,
        explanation:
          'Copilot berücksichtigt die für den Nutzer geltenden Zugriffsrechte.',
      },
      {
        question: 'Was bedeutet Oversharing?',
        options: [
          'Zu kurze Antworten',
          'Zu wenig Speicher',
          'Zu weit gefasste Freigaben',
          'Zu viele Prompts',
        ],
        correctIndex: 2,
        explanation:
          'Zu breite Freigaben können sensible Inhalte sichtbar machen.',
      },
      {
        question: 'Was gehört in einen öffentlichen Lernkatalog?',
        options: [
          'Interne Originalprotokolle',
          'Personenlisten',
          'Vertrauliche Dokumente',
          'Freigegebene oder neu erstellte allgemeine Übungen',
        ],
        correctIndex: 3,
        explanation:
          'Öffentliche Inhalte müssen freigabefähig und datensparsam sein.',
      },
    ],
    commonErrors: [
      'Freigaben nicht kontrollieren.',
      'Vertrauliche Daten in öffentliche Prompts kopieren.',
      'Automatische Quellenangaben mit Freigaben verwechseln.',
    ],
    limitations: [
      'Datenschutzanforderungen unterscheiden sich nach Kontext und Rechtsraum.',
      'Microsoft-Dokumentation ersetzt keine organisationsinterne Freigabe.',
      'Externe Plugins können gesonderte Prüfungen erfordern.',
    ],
    publicLearningResources: [
      {
        title: 'Datenschutz und Sicherheit von Copilot',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-privacy',
      },
      {
        title: 'Sicherheit für Microsoft Copilot',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/microsoft-365/copilot/security-microsoft-copilot',
      },
      {
        title: 'Copilot-Sicherheits- und Governance-Kontrollen',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-controls/copilot-controls-security-governance',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes:
      'Allgemeine Microsoft-Sicherheitsprinzipien sind dokumentiert; konkrete interne Richtlinien sind bewusst nicht enthalten.',
    practicalBenefit:
      'Du weißt genau, welche Daten in Copilot erlaubt sind, wie Microsoft-Rechte vererbt werden und warum du keine privaten KI-Tools für Firmendaten nutzen darfst.',
    whereToStart:
      'Prüfe auf copilot.cloud.microsoft oben rechts dein Firmenkonto-Schild („Enterprise Data Protection“ / grünes Schutz-Symbol) und eure internen IT-Richtlinien im Intranet.',
    tipsAndTricks: [
      'Copilot sieht immer nur genau die SharePoint-/OneDrive-Dateien, auf die DEIN Konto ohnehin Zugriff hat – aber prüfe vor dem Teilen eines Agenten, wer die Quelle lesen darf!',
      'Niemals Zugangsdaten, API-Keys, Passwörter oder streng geheime Personaldaten in Prompts kopieren.',
      'Nutze für dienstliche Themen immer den angemeldeten M365 Copilot Chat statt privater Web-Chatbots.',
    ],
  },
  {
    id: 'KIKA-001',
    title: 'Grundlagen generativer KI',
    category: 'KI-Grundlagen',
    level: 'Einsteiger',
    estimatedMinutes: 12,
    learningObjective:
      'Generative KI von klassischer Informationssuche unterscheiden und Ergebnisse kritisch einordnen.',
    explanation:
      'Generative KI erzeugt aus Eingaben neue Texte, Bilder oder andere Inhalte. Ein Sprachmodell berechnet passende sprachliche Fortsetzungen auf Basis erlernter Muster. Es ist keine verlässliche Datenbank. Auch überzeugende Antworten können falsch sein. Mit klaren Anweisungen und geeigneten Quellen wird die Arbeit oft nützlicher.',
    keyTakeaways: [
      'Generative KI erzeugt Inhalte.',
      'Ein Prompt beschreibt die Aufgabe.',
      'Antworten sind nicht automatisch Fakten.',
      'Quellen und Ergebnis müssen geprüft werden.',
    ],
    practicalExample: {
      title: 'Vom Prompt zur Antwort',
      origin: 'kika_demonstration',
      description:
        'In einer Einführung wurden Prompt, Sprachmodell und Antwortgenerierung anhand einer vereinfachten Darstellung erklärt.',
      workflow: [
        'Eingabe formulieren.',
        'Verarbeitung durch ein Sprachmodell erläutern.',
        'Ausgabe kritisch besprechen.',
      ],
      learningValue:
        'Schafft das Grundverständnis dafür, warum gute Prompts und Faktenprüfung zusammengehören.',
    },
    exercise: {
      title: 'Einen einfachen KI-Text prüfen',
      origin: 'didactic_new',
      instructions: [
        'Lass einen kurzen Einladungstext für ein erfundenes Lernangebot erstellen.',
        'Markiere Aussagen, die eine Tatsachenprüfung benötigen.',
        'Verbessere den Prompt mit einem festen Format.',
      ],
      examplePrompt:
        'Schreibe eine freundliche Einladung für ein fiktives 20-minütiges KI-Lernangebot. Erfinde weder Ort noch Datum. Markiere fehlende Angaben.',
      expectedResult:
        'Ein kurzer Einladungstext ohne erfundene Veranstaltungsdaten.',
    },
    knowledgeQuestions: [
      {
        question: 'Was kann generative KI?',
        options: [
          'Nur Dateien speichern',
          'Neue Inhalte erzeugen',
          'Nur rechnen',
          'Nur Termine buchen',
        ],
        correctIndex: 1,
        explanation: 'Sie generiert Inhalte aus Eingaben.',
      },
      {
        question: 'Was ist ein Prompt?',
        options: [
          'Ein Speicherort',
          'Eine Lizenz',
          'Eine Anweisung an KI',
          'Ein Netzwerkgerät',
        ],
        correctIndex: 2,
        explanation: 'Ein Prompt beschreibt die gewünschte Aufgabe.',
      },
      {
        question: 'Wie mit überzeugenden KI-Aussagen umgehen?',
        options: [
          'Immer glauben',
          'Sofort veröffentlichen',
          'Nie lesen',
          'Wichtige Fakten prüfen',
        ],
        correctIndex: 3,
        explanation: 'Flüssige Sprache ist kein Wahrheitsbeweis.',
      },
    ],
    commonErrors: [
      'Antworten als gesicherte Fakten übernehmen.',
      'Zu vage Aufgaben stellen.',
      'Fehlende Angaben nicht markieren.',
    ],
    limitations: [
      'KI kann Inhalte erfinden.',
      'Ausgaben können variieren.',
      'Funktionen hängen vom verwendeten Dienst ab.',
    ],
    publicLearningResources: [
      {
        title: 'Einführung in generative KI und Agenten',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/',
      },
      {
        title: 'Grundlagen generativer KI',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/training/modules/intro-generative-ai-explore-basics/',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes:
      'Vereinfachte Erklärung wurde fachlich präzisiert; keine Gleichsetzung des Modells mit einer Bibliothek.',
    practicalBenefit:
      'Du verstehst, warum Copilot keine „allwissende Datenbank“ ist, sondern Wahrscheinlichkeiten berechnet – und kannst Fehler sofort einordnen.',
    whereToStart:
      'Direkt in copilot.cloud.microsoft mit zwei kleinen Vergleichs-Prompts (einmal mit eigenen Stichworten, einmal ohne Kontext).',
    tipsAndTricks: [
      'Je vager dein Prompt, desto stärker „rät“ das Sprachmodell wahrscheinliche Standard-Antworten.',
      'Wenn du Fakten statt Kreativität willst, gib die konkrete Quelle per `/` oder Textausschnitt direkt mit.',
      'Achte auf Zahlen, Daten und Paragraphen: Sprachmodelle klingen auch dann 100 % überzeugt, wenn sie danebenliegen.',
    ],
  },
  {
    id: 'KIKA-002',
    title: 'Sprachmodelle und neuronale Netze',
    category: 'KI-Grundlagen',
    level: 'Einsteiger',
    estimatedMinutes: 15,
    learningObjective:
      'Tokens, Sprachmodelle und neuronale Netze grundlegend erklären.',
    explanation:
      'Ein großes Sprachmodell verarbeitet Text in kleineren Einheiten, sogenannten Tokens. Ein neuronales Netz hat beim Training Muster und Zusammenhänge gelernt. Bei der Ausgabe werden mögliche nächste Tokens bewertet. Moderne Modelle berücksichtigen dabei den bisherigen Kontext und komplexe interne Repräsentationen. Ein Systemprompt kann Verhalten vorgeben, ist aber kein eigener technischer Modelllayer.',
    keyTakeaways: [
      'Tokens sind Verarbeitungseinheiten.',
      'Neuronale Netze lernen statistische Muster.',
      'Kontext beeinflusst die Antwort.',
      'Systemanweisungen steuern Verhalten, sind kein Modellbestandteil.',
    ],
    practicalExample: {
      title: 'Vereinfachte Modellskizze',
      origin: 'kika_demonstration',
      description:
        'Eine Sitzung erklärte Sprachmodell, Systemanweisungen und neuronale Netze als Einstieg und besprach die Wahrscheinlichkeit von Wortfolgen.',
      workflow: [
        'Text in kleinere Einheiten denken.',
        'Wahrscheinliche Fortsetzungen vergleichen.',
        'Vereinfachungen ausdrücklich benennen.',
      ],
      learningValue:
        'Macht verständlich, warum Kontext und Formulierung die Antwortqualität direkt steuern.',
    },
    exercise: {
      title: 'Wortfolgen erkunden',
      origin: 'didactic_new',
      instructions: [
        'Beginne den Satz: Die Sonne scheint heute ...',
        'Notiere drei plausible Fortsetzungen.',
        'Vergleiche die Fortsetzungen mit unterschiedlichen Kontextangaben.',
      ],
      examplePrompt:
        'Ergänze den Satz Die Sonne scheint heute mit drei möglichen Fortsetzungen. Erkläre, wie der Kontext die Auswahl verändert.',
      expectedResult:
        'Drei unterschiedliche Fortsetzungen mit einer einfachen Kontexterklärung.',
    },
    knowledgeQuestions: [
      {
        question: 'Was sind Tokens?',
        options: [
          'Dateirechte',
          'Verarbeitungseinheiten von Text',
          'Besprechungen',
          'Speichergeräte',
        ],
        correctIndex: 1,
        explanation: 'Text wird in Tokens zerlegt.',
      },
      {
        question: 'Was beeinflusst die Ausgabe?',
        options: [
          'Nur die Schriftfarbe',
          'Nur der Dateiname',
          'Prompt und Kontext',
          'Nur die Uhrzeit',
        ],
        correctIndex: 2,
        explanation: 'Kontext verändert die möglichen Fortsetzungen.',
      },
      {
        question: 'Ist ein Systemprompt eine Schicht des neuronalen Netzes?',
        options: [
          'Ja immer',
          'Nur in Tabellen',
          'Nur in Bildern',
          'Nein, er ist eine Anweisung',
        ],
        correctIndex: 3,
        explanation: 'Anweisungen und Modellarchitektur sind zu unterscheiden.',
      },
    ],
    commonErrors: [
      'Modell als unveränderliche Wissensbibliothek darstellen.',
      'Tokens immer mit ganzen Wörtern gleichsetzen.',
      'Systemprompt als neuronale Schicht beschreiben.',
    ],
    limitations: [
      'Die Erklärung vereinfacht technische Details.',
      'Tokenisierung ist modellabhängig.',
      'Wahrscheinlichkeiten garantieren keine Wahrheit.',
    ],
    publicLearningResources: [
      {
        title: 'Einführung in generative KI und Agenten',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/',
      },
      {
        title: 'Große Sprachmodelle verstehen',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/training/modules/intro-generative-ai-explore-basics/',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes: 'Technische Vereinfachungen wurden fachlich präzisiert.',
    practicalBenefit:
      'Du erkennst, warum Reihenfolge, klare Begriffe und kurze Sätze im Prompt die Antwortqualität massiv verbessern.',
    whereToStart:
      'In copilot.cloud.microsoft: Teste denselben Sachverhalt einmal als unstrukturierten Bandwurmsatz und einmal mit nummerierten Anforderungen.',
    tipsAndTricks: [
      'Wichtige Regeln gehören an den Anfang oder ganz ans Ende des Prompts – mitten in langen Textwänden gehen Details eher unter.',
      'Nutze klare Trennzeichen (z. B. `### Text ###` oder Anführungszeichen), um deine Anweisung vom zu bearbeitenden Text abzugrenzen.',
      'Bei sehr langen Dokumenten lieber kapitelweise vorgehen statt 80 Seiten auf einmal einzuwerfen.',
    ],
  },
  {
    id: 'KIKA-004',
    title: 'Grounding und Datenzugriff',
    category: 'Arbeitskontext und Quellen',
    level: 'Fortgeschritten',
    estimatedMinutes: 15,
    learningObjective:
      'Grounding, Berechtigungen und Quellenprüfung unterscheiden.',
    explanation:
      'Grounding bedeutet, eine KI-Antwort auf zusätzliche relevante Informationen zu stützen, etwa auf zulässige Arbeitsdokumente. Das Sprachmodell wird dadurch nicht automatisch neu trainiert. Der Datenzugriff hängt von Identität, Berechtigungen, verfügbaren Quellen und Produktfunktionen ab. Ein Treffer kann veraltet oder missverständlich sein. Deshalb sind Belegstellen und Zugriffsrechte zu prüfen.',
    keyTakeaways: [
      'Grounding nutzt zusätzlichen Kontext.',
      'Zugriff folgt Berechtigungen.',
      'Mehr Quellen bedeuten nicht immer bessere Qualität.',
      'Belegstellen müssen geprüft werden.',
    ],
    practicalExample: {
      title: 'Quellenzugriff bei einem Agenten',
      origin: 'kika_demonstration',
      description:
        'Im Rahmen der Agentenvorstellung wurde erläutert, wie bereitgestellte Wissensquellen die Antworten beeinflussen und wie Freigaben den Zugriff begrenzen.',
      workflow: [
        'Zulässige Quelle auswählen.',
        'Frage mit Quellenbezug stellen.',
        'Antwort und Zugriffsrechte prüfen.',
      ],
      learningValue:
        'Zeigt, dass gezielte, berechtigte Quellen bessere und sicherere Antworten liefern.',
    },
    exercise: {
      title: 'Zwei erfundene Richtlinien vergleichen',
      origin: 'didactic_new',
      instructions: [
        'Schreibe zwei kurze widersprüchliche Testtexte über eine fiktive Bibliothek.',
        'Gib beide als Kontext vor.',
        'Fordere eine Antwort mit Quellenhinweis.',
        'Kennzeichne den Widerspruch.',
      ],
      examplePrompt:
        'Antworte nur anhand der zwei bereitgestellten fiktiven Texte. Nenne zu jeder Aussage die Quelle. Bei Widersprüchen sage ausdrücklich, dass keine eindeutige Antwort möglich ist.',
      expectedResult:
        'Eine Antwort mit Quellenbezug und sichtbar markiertem Widerspruch.',
    },
    knowledgeQuestions: [
      {
        question: 'Was bedeutet Grounding?',
        options: [
          'Daten löschen',
          'Antworten auf Kontext stützen',
          'Lizenzen vergeben',
          'Ein Modell neu trainieren',
        ],
        correctIndex: 1,
        explanation: 'Zusätzliche Quellen dienen als Kontext.',
      },
      {
        question: 'Was steuert Arbeitsdatenzugriff?',
        options: [
          'Nur Promptlänge',
          'Nur Dateigröße',
          'Berechtigungen und Produktkontext',
          'Nur Sprache',
        ],
        correctIndex: 2,
        explanation: 'Zugriff ist an Rechte gebunden.',
      },
      {
        question: 'Was bei widersprüchlichen Quellen?',
        options: [
          'Eine Version erfinden',
          'Alles zusammenführen',
          'Belege ignorieren',
          'Widerspruch nennen',
        ],
        correctIndex: 3,
        explanation: 'Ein Widerspruch muss sichtbar bleiben.',
      },
    ],
    commonErrors: [
      'Freigaben mit Suchbarkeit verwechseln.',
      'Quellen als garantiert aktuell betrachten.',
      'Vertrauliche Texte unkontrolliert teilen.',
    ],
    limitations: [
      'Zugriffsrechte können sich ändern.',
      'Nicht jede Quelle ist indexiert oder unterstützt.',
      'Grounding verhindert Halluzinationen nicht vollständig.',
    ],
    publicLearningResources: [
      {
        title: 'Überblick über Copilot und Grounding',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-overview',
      },
      {
        title: 'Datenzugriff und Datenschutzarchitektur',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/microsoft-365/copilot/architecture-data-protection-auditing',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes: 'Grounding- und Berechtigungsprinzipien durch Microsoft Learn belegt.',
    practicalBenefit:
      'Du nutzt „Grounding“ gezielt: Copilot antwortet auf Basis eurer echten Firmendokumente statt mit allgemeinem Internet-Wissen.',
    whereToStart:
      'In copilot.cloud.microsoft (Schalter „Arbeit“ / „Work“ aktivieren, falls M365-Lizenz vorhanden) oder durch Tippen von `/` im Eingabefeld, um eine konkrete Datei auszuwählen.',
    tipsAndTricks: [
      'Tippe `/` im Chatfeld, um gezielt 1–2 konkrete Word-/PDF-Dateien als Quelle zu verknüpfen – das ist viel genauer als eine Suche über ganz SharePoint.',
      'Klicke nach der Antwort immer auf die kleinen hochgestellten Quellen-Ziffern `[1]`, `[2]`, um zu prüfen, ob der Beleg wirklich zur Aussage passt.',
      'Wenn Copilot „Ich habe dazu nichts gefunden“ sagt, prüfe, ob du im Reiter „Arbeit“ bist und ob die Datei in deinem OneDrive/SharePoint liegt.',
    ],
  },
  {
    id: 'KIKA-005',
    title: 'Halluzinationen und Faktenprüfung',
    category: 'Qualitätssicherung',
    level: 'Einsteiger',
    estimatedMinutes: 15,
    learningObjective:
      'Unbelegte KI-Aussagen erkennen und systematisch prüfen.',
    explanation:
      'Eine Halluzination ist eine von der KI erzeugte, sachlich falsche oder unbelegte Aussage. Auch erfundene Zitate und Quellen sind möglich. Prüfe besonders Zahlen, Termine, Zitate und Entscheidungen gegen verlässliche Originalquellen. Wenn eine Information fehlt, sollte das Ergebnis die Lücke benennen statt eine plausible Ergänzung zu erfinden.',
    keyTakeaways: [
      'Plausibilität ist kein Beweis.',
      'Originalquellen haben Vorrang.',
      'Unbekannte Angaben markieren.',
      'Zitate und Zahlen gezielt gegenprüfen.',
    ],
    practicalExample: {
      title: 'Agentenantwort mit bekanntem Fall vergleichen',
      origin: 'kika_demonstration',
      description:
        'In einem Workshop wurde empfohlen, Agenten mit einem bekannten richtigen Ergebnis zu testen und Fehler vor der Weiterverwendung zu korrigieren.',
      workflow: [
        'Bekannten Testfall wählen.',
        'Antwort erzeugen.',
        'Behauptungen gegen Ausgangstext prüfen.',
        'Abweichungen korrigieren.',
      ],
      learningValue:
        'Trainiert den kritischen Blick auf vermeintlich perfekte KI-Texte.',
    },
    exercise: {
      title: 'Faktencheck mit fiktiver Quelle',
      origin: 'didactic_new',
      instructions: [
        'Nutze einen kurzen selbst geschriebenen Text mit zwei Fakten.',
        'Lass Copilot fünf Aussagen dazu erzeugen.',
        'Markiere alles, was nicht aus dem Text folgt.',
        'Fordere eine korrigierte Version.',
      ],
      examplePrompt:
        'Extrahiere ausschließlich belegte Aussagen aus dem beigefügten fiktiven Text. Zitiere jeweils die passende Stelle. Wenn Angaben fehlen, schreibe nicht belegt.',
      expectedResult:
        'Eine Liste belegter Aussagen ohne erfundene Ergänzungen.',
    },
    knowledgeQuestions: [
      {
        question: 'Was ist eine Halluzination?',
        options: [
          'Eine sichere Quelle',
          'Eine erfundene oder falsche KI-Aussage',
          'Ein Dateiformat',
          'Eine Lizenz',
        ],
        correctIndex: 1,
        explanation: 'KI kann unbelegte Inhalte erzeugen.',
      },
      {
        question: 'Wie Zahlen prüfen?',
        options: [
          'Nach Gefühl',
          'Nur auf Stil achten',
          'Gegen Originalquelle abgleichen',
          'Immer runden',
        ],
        correctIndex: 2,
        explanation: 'Zahlen müssen belegbar sein.',
      },
      {
        question: 'Was bei fehlendem Beleg?',
        options: [
          'Raten',
          'Ausdenken',
          'Verstecken',
          'Als unbelegt markieren',
        ],
        correctIndex: 3,
        explanation: 'Nicht belegte Aussagen dürfen nicht als Fakten erscheinen.',
      },
    ],
    commonErrors: [
      'Fiktive Quellen für echt halten.',
      'Zitate nicht prüfen.',
      'Eine überzeugende Formulierung als Bestätigung ansehen.',
    ],
    limitations: [
      'Auch Quellen können Fehler enthalten.',
      'Automatische Quellenverweise können ungenau sein.',
      'Keine Methode garantiert absolute Fehlerfreiheit.',
    ],
    publicLearningResources: [
      {
        title: 'Kritischer Umgang mit generativer KI',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/training/modules/intro-generative-ai-explore-basics/',
      },
      {
        title: 'Generative KI und ihre Grenzen',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes: 'Faktenprüfung aus Workshop-Methodik abgeleitet.',
    practicalBenefit:
      'Du erkennst typische KI-Halluzinationen in 30 Sekunden, bevor sie in Kundenmails, Verträgen oder Präsentationen landen.',
    whereToStart:
      'Nimm eine beliebige Copilot-Antwort (z. B. aus einer Dokumenten-Zusammenfassung) und prüfe sie mit unserer 3-Punkte-Checkliste.',
    tipsAndTricks: [
      'Prüfe immer drei Dinge zuerst: 1) Zahlen & Beträge, 2) Datumsangaben & Fristen, 3) Eigennamen & Links.',
      'Ergänze Prompts bei Analysen um: „Zitiere zu jeder Zahl die genaue Fundstelle aus dem Text. Wenn etwas fehlt, schreibe [nicht angegeben].“',
      'Lass dir bei Unsicherheit von Copilot selbst die Gegenprobe machen: „Welche Annahmen in deiner Antwort sind nicht direkt durch den Text belegt?“',
    ],
  },
  {
    id: 'KIKA-011',
    title: 'Copilot in PowerPoint',
    category: 'Präsentationen',
    level: 'Fortgeschritten',
    estimatedMinutes: 15,
    learningObjective:
      'Copilot für Präsentationsentwürfe nutzen und Inhalt sowie Gestaltung prüfen.',
    explanation:
      'Copilot kann je nach Lizenz und Produktoberfläche Präsentationen entwerfen, Folien ergänzen und Inhalte überarbeiten. Gute Ergebnisse benötigen klare Zielgruppe, Gliederung, Quellen und Gestaltungsregeln. Automatisch erzeugte Folien und Sprechhinweise können voneinander abweichen. Vor einer Weitergabe sind Zahlen, Aussagen, Layout und Rechte an Bildern zu prüfen.',
    keyTakeaways: [
      'Zielgruppe und Kernaussage festlegen.',
      'Präsentation in kleinen Schritten verbessern.',
      'Vorlagen gezielt verwenden.',
      'Sprechhinweise und Folien abgleichen.',
    ],
    practicalExample: {
      title: 'Präsentation iterativ verbessern',
      origin: 'kika_demonstration',
      description:
        'Eine Sitzung diskutierte schwache Präsentationsentwürfe aus Notizbüchern und bessere Ergebnisse nach konkreteren, schrittweisen Anweisungen.',
      workflow: [
        'Entwurf beurteilen.',
        'Inhalt und Gestaltung getrennt spezifizieren.',
        'Überarbeitete Fassung prüfen.',
      ],
      learningValue:
        'Zeigt, dass schrittweise Spezifikation von Inhalt und Layout deutlich bessere Folien liefert.',
    },
    exercise: {
      title: 'Vier Folien für einen erfundenen Workshop',
      origin: 'didactic_new',
      instructions: [
        'Definiere Titel, Lernziel und drei Kernaussagen.',
        'Bitte um eine Gliederung mit vier Folien.',
        'Prüfe jede Aussage.',
        'Überarbeite unklare Folientexte.',
      ],
      examplePrompt:
        'Erstelle eine Gliederung für vier Folien zu einem fiktiven Workshop über gute KI-Fragen. Je Folie: Titel, maximal drei Stichpunkte und kurze Sprechhinweise. Keine erfundenen Zahlen.',
      expectedResult:
        'Vier logisch aufeinander aufbauende Folienentwürfe mit passenden Sprechhinweisen.',
    },
    knowledgeQuestions: [
      {
        question: 'Was verbessert eine Präsentationsanweisung?',
        options: [
          'Nur ein langer Titel',
          'Zielgruppe und Struktur',
          'Nur eine Farbe',
          'Keine Prüfung',
        ],
        correctIndex: 1,
        explanation: 'Klare Vorgaben steuern den Entwurf.',
      },
      {
        question: 'Was muss geprüft werden?',
        options: [
          'Nur die Dateigröße',
          'Nur die Animation',
          'Inhalt, Layout und Sprechhinweise',
          'Nur die Anzahl',
        ],
        correctIndex: 2,
        explanation: 'Mehrere Ebenen können fehlerhaft sein.',
      },
      {
        question: 'Sind alle PowerPoint-Copilot-Funktionen überall verfügbar?',
        options: [
          'Ja',
          'Immer ohne Lizenz',
          'Nur offline',
          'Nein, abhängig von Umgebung und Lizenz',
        ],
        correctIndex: 3,
        explanation: 'Funktionen unterscheiden sich nach Lizenz und Rollout.',
      },
    ],
    commonErrors: [
      'Vage Gestaltungsanweisungen.',
      'Sprechhinweise ungeprüft übernehmen.',
      'Erfundene Zahlen auf Folien verwenden.',
    ],
    limitations: [
      'Funktionen und Vorlagenunterstützung variieren.',
      'KI kann unpassende Bilder oder Layouts vorschlagen.',
      'Nicht jeder Entwurf entspricht einer Corporate-Design-Vorgabe.',
    ],
    publicLearningResources: [
      {
        title: 'Präsentation in PowerPoint erstellen',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/create-a-presentation-in-powerpoint-422250f8-5721-4cea-92cc-202fa7b89617',
      },
      {
        title: 'PowerPoint-Agent in Copilot verwenden',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/office/365-copilot-app/get-started-with-word-excel-and-powerpoint-agents-in-microsoft-365-copilot',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes:
      'PowerPoint-Grundfunktionen über Microsoft Support belegt.',
    practicalBenefit:
      'Aus einem fertigen Word-Konzept entsteht in unter 5 Minuten ein strukturierter Folien-Entwurf im Firmen-Design inklusive Sprechernotizen.',
    whereToStart:
      'Öffne zuerst eure leere Firmen-Vorlage (.potx/.pptx) in PowerPoint (nicht eine völlig leere Standard-Datei!) und klicke oben rechts im Menüband auf das Copilot-Symbol.',
    tipsAndTricks: [
      'Immer zuerst euer Corporate-Design-Template öffnen, damit Copilot direkt die richtigen Farben, Schriftarten und Master-Layouts verwendet.',
      'Nutze den Befehl „Erstelle eine Präsentation aus /[Dateiname.docx]“ und gib die gewünschte Folienzahl an (z. B. „maximal 8 Folien“).',
      'Kürze überfüllte Folien nachträglich per Chat: „Fasse Folie 3 in maximal 4 kurze Stichpunkte zusammen und schiebe die Details in die Sprechernotizen.“',
    ],
  },
  {
    id: 'KIKA-021',
    title: 'Copilot Studio',
    category: 'Agentenentwicklung',
    level: 'Fortgeschritten',
    estimatedMinutes: 20,
    learningObjective:
      'Ein Agentenprojekt mit Wissensquellen, Werkzeugen und Tests planen.',
    explanation:
      'Copilot Studio ist eine Entwicklungsumgebung für KI-Agenten. Agenten können Anweisungen, Wissensquellen, Themen, Werkzeuge und Workflows kombinieren. Vor der Entwicklung müssen Aufgabe, Berechtigungen und gewünschte Aktionen feststehen. Verschiedene Agentenarchitekturen und Lizenzen bieten unterschiedliche Funktionen. Ein Agent wird vor der Veröffentlichung getestet und kontrolliert.',
    keyTakeaways: [
      'Ziel vor dem Bau definieren.',
      'Wissensquellen und Werkzeuge trennen.',
      'Aktionen brauchen Berechtigungen.',
      'Testen vor Veröffentlichen.',
      'Kosten und Governance berücksichtigen.',
    ],
    practicalExample: {
      title: 'Erweiterte Agentenfunktionen vorstellen',
      origin: 'kika_demonstration',
      description:
        'Eine Sitzung zeigte die Abgrenzung einfacher Agenten von erweiterten Funktionen wie Werkzeugen, Integrationen und Tests in Copilot Studio.',
      workflow: [
        'Anwendungsfall festlegen.',
        'Wissen und Aktionen unterscheiden.',
        'Testmöglichkeiten erläutern.',
      ],
      learningValue:
        'Hilft bei der Entscheidung, wann Agent Builder reicht und wann Copilot Studio sinnvoll wird.',
    },
    exercise: {
      title: 'Lernagent ohne echte Daten entwerfen',
      origin: 'didactic_new',
      instructions: [
        'Beschreibe einen Agenten für fiktive Schulungsfragen.',
        'Lege drei erlaubte Themen fest.',
        'Definiere, was bei unbekannten Fragen geschehen soll.',
        'Plane drei Testfälle.',
        'Führe keine Veröffentlichung durch.',
      ],
      examplePrompt:
        'Entwirf die Anweisungen für einen Lernagenten zu drei fiktiven Schulungsthemen. Verwende nur bereitgestellte Texte, nenne Belege und sage bei fehlendem Wissen offen Bescheid.',
      expectedResult:
        'Ein Agentenentwurf mit Ziel, Regeln, Quellen und drei Testfällen.',
    },
    knowledgeQuestions: [
      {
        question: 'Wofür dient Copilot Studio?',
        options: [
          'Nur E-Mails lesen',
          'Agenten entwickeln und verwalten',
          'Nur Folien färben',
          'Nur Kalender anzeigen',
        ],
        correctIndex: 1,
        explanation: 'Copilot Studio dient der Agentenentwicklung.',
      },
      {
        question: 'Was braucht eine Aktion?',
        options: [
          'Nur einen Namen',
          'Nur ein Bild',
          'Werkzeug und Berechtigung',
          'Nur eine längere Antwort',
        ],
        correctIndex: 2,
        explanation: 'Aktionen benötigen passende Funktionen und Rechte.',
      },
      {
        question: 'Was vor der Veröffentlichung?',
        options: [
          'Alle Tests überspringen',
          'Zugriffe öffnen',
          'Kosten ignorieren',
          'Funktion und Sicherheit prüfen',
        ],
        correctIndex: 3,
        explanation: 'Vor der Freigabe müssen Ergebnisse und Rechte kontrolliert werden.',
      },
    ],
    commonErrors: [
      'Agent ohne klares Ziel erstellen.',
      'Alle Quellen ungeprüft verbinden.',
      'Tests und Kosten ignorieren.',
    ],
    limitations: [
      'Funktionen hängen von Agentenarchitektur und Lizenz ab.',
      'Workflows können zusätzliche Konfiguration benötigen.',
      'Unkontrollierte Aktionen bergen Risiken.',
    ],
    publicLearningResources: [
      {
        title: 'Copilot Studio Agentenübersicht',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-overview',
      },
      {
        title: 'Neuen Agenten erstellen',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/build-new-agent',
      },
      {
        title: 'Agenten erstellen und testen',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-get-started',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes:
      'Funktionen anhand öffentlicher Microsoft-Learn-Dokumentation beschrieben.',
    practicalBenefit:
      'Du weißt genau, wann der einfache Agent Builder nicht mehr reicht und wann du für echte Systemintegrationen in Copilot Studio wechselst.',
    whereToStart:
      'Öffne copilotstudio.microsoft.com (mit Power-Platform-/Maker-Berechtigung) – oder starte im Agent Builder und nutze bei Bedarf die „In Copilot Studio kopieren“-Funktion.',
    tipsAndTricks: [
      'Starte einfache Q&A-Ideen immer im Agent Builder – erst wenn du externe APIs, Genehmigungen oder Teams-/Web-Kanäle brauchst, lohnt sich Copilot Studio.',
      'Behalte die Kosten im Blick: Copilot Studio rechnet verbrauchsbasiert über „Copilot Credits“ ab (anders als die feste M365-Userlizenz).',
      'Nutze in Copilot Studio getrennte Umgebungen (Dev → Test → Prod), bevor du einen Bot für das ganze Unternehmen freischaltest.',
    ],
  },
  {
    id: 'KIKA-024',
    title: 'Praxisbeispiele und Anwendungsfälle',
    category: 'Praxislabor',
    level: 'Fortgeschritten',
    estimatedMinutes: 20,
    learningObjective:
      'Geeignete KI-Anwendungsfälle erkennen und anhand klarer Kriterien bewerten.',
    explanation:
      'Ein guter KI-Anwendungsfall hat ein verständliches Ziel, wiederkehrende Arbeitsschritte, geeignete Eingaben und überprüfbare Ergebnisse. In den Sitzungen wurden unter anderem ein Lernagent, Meetingvorbereitung, ein Fragenkatalog für ein Erstgespräch und schrittweise entwickelte Automatisierungsideen behandelt. Die Beispiele sind hier auf allgemeine Muster reduziert.',
    keyTakeaways: [
      'Wiederkehrende Aufgaben bevorzugen.',
      'Zuerst Problem und Ergebnis klären.',
      'Anforderungsaufnahme und Lösungsentwurf trennen.',
      'Mit fiktiven Daten testen.',
      'Nutzen und Risiken prüfen.',
    ],
    practicalExample: {
      title: 'Fragenkatalog für ein Erstgespräch',
      origin: 'kika_demonstration',
      description:
        'Ein Agent wurde anhand einer anonymisierten Anforderung entwickelt, um vor einem Lösungsvorschlag zunächst die wichtigsten Verständnisfragen zu sammeln.',
      workflow: [
        'Ausgangsproblem beschreiben.',
        'Nur offene Verständnisfragen ableiten.',
        'Bereits beantwortete Fragen entfernen.',
        'Lösungsentwurf zurückstellen.',
      ],
      learningValue:
        'Zeigt, wie strukturierte Vorab-Klärung typische Fehlstarts in Projekten verhindert.',
    },
    exercise: {
      title: 'Drei Ideen vergleichen',
      origin: 'didactic_new',
      instructions: [
        'Betrachte einen Lernagenten, eine einmalige Übersetzung und einen regelmäßigen Meetingüberblick.',
        'Bewerte Häufigkeit, Datenbedarf und Prüfbarkeit.',
        'Wähle einen Fall und definiere eine Erfolgskontrolle.',
      ],
      examplePrompt:
        'Bewerte diese drei fiktiven KI-Ideen nach Wiederholbarkeit, Datenrisiko, erwartbarem Nutzen und Testbarkeit. Gib keine personenbezogenen Beispiele aus.',
      expectedResult:
        'Eine begründete Priorisierung mit einem sicheren ersten Testfall.',
    },
    knowledgeQuestions: [
      {
        question: 'Was ist ein guter Startpunkt?',
        options: [
          'Unklare Großlösung',
          'Wiederkehrende klar definierte Aufgabe',
          'Alle Daten gleichzeitig',
          'Ohne Test',
        ],
        correctIndex: 1,
        explanation: 'Klare wiederkehrende Aufgaben sind gut prüfbar.',
      },
      {
        question: 'Was kommt vor dem Lösungsdesign?',
        options: [
          'Sofort programmieren',
          'Alle Tools kaufen',
          'Problem und Anforderungen klären',
          'Sofort veröffentlichen',
        ],
        correctIndex: 2,
        explanation: 'Erst das Problem verstehen.',
      },
      {
        question: 'Wie Originalbeispiele öffentlich verwenden?',
        options: [
          'Vollständig kopieren',
          'Mit Namen versehen',
          'Mit Originaldaten zeigen',
          'Anonymisieren und Freigabe prüfen',
        ],
        correctIndex: 3,
        explanation: 'Öffentliche Beispiele müssen datensparsam sein.',
      },
    ],
    commonErrors: [
      'Lösung vor Problemverständnis festlegen.',
      'Einmalige Fälle unnötig automatisieren.',
      'Originaldaten in Übungen übernehmen.',
    ],
    limitations: [
      'Nicht jeder Fall lohnt einen Agenten.',
      'Nutzen muss praktisch geprüft werden.',
      'Einige Sitzungsbeispiele waren Diskussionen statt Live-Demonstrationen.',
    ],
    publicLearningResources: [
      {
        title: 'KI und Agenten verstehen',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/',
      },
      {
        title: 'Copilot Studio Agentenübersicht',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-overview',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes: 'Ausschließlich anonymisierte Muster ohne interne Falldaten.',
    practicalBenefit:
      'Du kannst Fachabteilungen in einem 15-Minuten-Erstgespräch sauber beraten, ob ein Thema per Normal-Chat, Agent Builder oder Copilot Studio gelöst wird.',
    whereToStart:
      'Nutze den Fragenkatalog aus dem Praxisbeispiel direkt in deinem nächsten Discovery-Call mit einer Fachabteilung (oder ergänzend unseren Werkzeugfinder).',
    tipsAndTricks: [
      'Frage immer zuerst nach der Häufigkeit und dem Schmerzpunkt – nicht nach dem Wunsch-Tool.',
      'Kläre früh: „Wo liegen die Daten heute (SharePoint, Excel, CRM, ERP)?“ – das entscheidet sofort über Agent Builder vs. Copilot Studio.',
      'Starte jedes Pilotprojekt mit 2–3 echten Beispielfällen der Fachabteilung als Akzeptanztest.',
    ],
  },
  {
    id: 'KIKA-028',
    title: 'Automatisierte Arbeitsabläufe',
    category: 'Automatisierung',
    level: 'Fortgeschritten',
    estimatedMinutes: 18,
    learningObjective:
      'Zwischen KI-Antworten und automatischen Aktionen unterscheiden und einen sicheren Ablauf entwerfen.',
    explanation:
      'Ein automatisierter Arbeitsablauf verbindet Auslöser, Eingaben, Regeln, Aktionen und Prüfungen. Ein KI-Agent kann Informationen vorbereiten oder geeignete Werkzeuge aufrufen. Eine tatsächliche Aktion, etwa eine Nachricht zu versenden, braucht passende technische Berechtigungen. Kritische Schritte sollten eine Bestätigung verlangen. Vor der Nutzung müssen Fehlerpfade, Kosten und Protokollierung bedacht werden.',
    keyTakeaways: [
      'Antwort und Aktion unterscheiden.',
      'Auslöser und Eingaben definieren.',
      'Berechtigungen begrenzen.',
      'Bestätigung vor wichtigen Aktionen.',
      'Fehlerfälle testen.',
    ],
    practicalExample: {
      title: 'Kontextbezogene Nachrichtenbearbeitung diskutieren',
      origin: 'didactic_new',
      description:
        'Eine Sitzung besprach, ob ein Agent Nachrichten nach Inhalt sortieren und mit erweiterten Werkzeugen Aktionen auslösen könnte. Die konkrete Umsetzung wurde als Prüfaufgabe behandelt, nicht als erfolgreich demonstrierte Automatisierung.',
      workflow: [
        'Anforderung aufnehmen.',
        'Notwendige Werkzeuge bestimmen.',
        'Berechtigungen und Freigabe klären.',
      ],
      learningValue:
        'Betont die Bedeutung menschlicher Freigabepunkte vor automatisierten Aktionen.',
    },
    exercise: {
      title: 'Sicheren Freigabeprozess skizzieren',
      origin: 'didactic_new',
      instructions: [
        'Entwirf einen Ablauf für fiktive Schulungsanmeldungen.',
        'Lege Auslöser, Datenfelder und Prüfschritt fest.',
        'Baue eine menschliche Freigabe vor der Bestätigung ein.',
        'Notiere Fehlerfälle und Abbruchbedingungen.',
      ],
      examplePrompt:
        'Erstelle einen Ablaufplan in Textform für fiktive Schulungsanmeldungen: Eingang, Prüfung, menschliche Freigabe, Bestätigung. Keine echten Nachrichten versenden und keine persönlichen Daten verwenden.',
      expectedResult:
        'Ein nachvollziehbarer Ablauf mit Freigabepunkt und Fehlerbehandlung.',
    },
    knowledgeQuestions: [
      {
        question: 'Was ist ein Workflow-Auslöser?',
        options: [
          'Ein Folientitel',
          'Ein Ereignis, das einen Ablauf startet',
          'Ein Passwort',
          'Ein Sprachmodell',
        ],
        correctIndex: 1,
        explanation: 'Ein Trigger startet den Prozess.',
      },
      {
        question: 'Was braucht eine externe Aktion?',
        options: [
          'Nur einen Prompt',
          'Nur ein Emoji',
          'Passendes Werkzeug und Rechte',
          'Nur eine Datei',
        ],
        correctIndex: 2,
        explanation: 'Aktionen sind technisch und rechtlich begrenzt.',
      },
      {
        question: 'Was ist bei wichtigen Aktionen sinnvoll?',
        options: [
          'Automatisch alles senden',
          'Tests überspringen',
          'Rechte ausweiten',
          'Menschliche Bestätigung',
        ],
        correctIndex: 3,
        explanation: 'Eine Freigabe reduziert Fehlaktionen.',
      },
    ],
    commonErrors: [
      'KI-Antwort als ausgeführte Aktion behandeln.',
      'Fehlerfälle ignorieren.',
      'Unnötige Berechtigungen vergeben.',
    ],
    limitations: [
      'Automatisierung kann zusätzliche Lizenzen oder Kosten verursachen.',
      'Einige Integrationen sind nicht in jeder Umgebung verfügbar.',
      'Die diskutierte Nachrichtenautomatisierung war nicht abschließend bestätigt.',
    ],
    publicLearningResources: [
      {
        title: 'Copilot Studio Workflows',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/',
      },
      {
        title: 'Agenten und Automatisierung',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-overview',
      },
      {
        title: 'Agenten mit Werkzeugen erstellen',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/build-new-agent',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes:
      'Sicherheits- und Freigabeprinzipien für automatisierte Abläufe ohne interne Falldaten.',
    practicalBenefit:
      'Du verstehst, wie autonome/mehrstufige Workflows (z. B. Copilot Cowork oder Copilot Studio Flows) sicher mit menschlichen Freigabe-Schranken gestaltet werden.',
    whereToStart:
      'In Copilot Studio unter „Flows / Actions“ (mit Trigger- und Freigabeschritt) bzw. in Copilot Cowork für mehrstufige M365-Aufgaben (sofern im Tenant freigeschaltet).',
    tipsAndTricks: [
      'Baue bei jedem schreibenden Workflow (Mail senden, Ticket schließen, Bestellung auslösen) zwingend einen „Human-in-the-Loop“-Bestätigungsschritt ein.',
      'Beginne Automatisierungen immer erst im „Nur-Entwurf“-Modus (z. B. Mail als Entwurf speichern statt direkt absenden).',
      'Dokumentiere klar, welche Berechtigungen der Flow nutzt (User-Kontext vs. Service-Konto), um unbeabsichtigte Datenzugriffe zu verhindern.',
    ],
  },
];
