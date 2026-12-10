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
  },
  {
    id: 'KIKA-027',
    title: 'KI-Agenten systematisch testen und verbessern',
    category: 'Qualitätssicherung',
    level: 'Fortgeschritten',
    estimatedMinutes: 15,
    learningObjective:
      'Einen Agenten mit bekannten Testfällen überprüfen, Fehler erkennen und seine Anweisungen gezielt verbessern.',
    explanation:
      'Ein Agent sollte nicht allein danach beurteilt werden, ob seine Antworten überzeugend klingen. Entscheidend ist, ob er die Aufgabe richtig erfüllt. Dafür werden Testfälle mit bekannten Ergebnissen verwendet. Die tatsächlichen Antworten werden mit den erwarteten Ergebnissen verglichen. Fehler werden dokumentiert und die Anweisungen gezielt angepasst. Danach wird derselbe Test erneut durchgeführt – ergänzt um neue Testfälle für Grenzfälle.',
    keyTakeaways: [
      'Ein überzeugend formulierter Text kann sachlich falsch sein.',
      'Testfälle benötigen klare Erwartungen.',
      'Bekannte Ergebnisse erleichtern die Fehlererkennung.',
      'Änderungen sollten nachvollziehbar dokumentiert werden.',
      'Nach jeder Änderung muss erneut getestet werden.',
      'Auch fehlende Informationen und Grenzfälle gehören zum Test.',
    ],
    practicalExample: {
      title: 'Einen Agenten nach einem fehlerhaften Test korrigieren',
      origin: 'kika_demonstration',
      description:
        'Im Workshop wurde erläutert, wie ein Agent verbessert wird, wenn er Anforderungen nicht vollständig berücksichtigt.',
      workflow: [
        'Ein Agent wird mit einer bekannten Aufgabe getestet.',
        'Die Antwort wird mit dem gewünschten Ergebnis verglichen.',
        'Fehlende oder falsche Bestandteile werden identifiziert.',
        'Die ursprüngliche Entwicklungsunterhaltung wird erneut verwendet.',
        'Die Anforderungen werden korrigiert oder ergänzt.',
        'Der Agent erhält die aktualisierte Anweisung und wird erneut getestet.',
      ],
      learningValue:
        'Die Vorführung verdeutlicht den Nutzen einer nachvollziehbaren und schrittweisen Verbesserung.',
    },
    exercise: {
      title: 'Teste einen Agenten mit drei Beispielen',
      origin: 'didactic_new',
      instructions: [
        'Erstelle oder verwende einen Agenten, der aus kurzen Texten Aufgaben erkennt.',
        'Testfall 1: „Bitte sende den Bericht bis Freitag.“ → Erwartung: Aufgabe und Frist werden erkannt.',
        'Testfall 2: „Der Bericht wurde gestern versendet.“ → Erwartung: Keine neue Aufgabe wird erfunden.',
        'Testfall 3: „Wir sollten irgendwann den Bericht prüfen.“ → Erwartung: Mögliche Aufgabe wird erkannt, keine konkrete Frist erfunden.',
        'Vergleiche die Antworten, verbessere die Anweisungen und wiederhole alle drei Tests.',
      ],
      expectedResult:
        'Der Agent unterscheidet eindeutige Aufgaben von erledigten Tätigkeiten und unklaren Absichten; fehlende Fristen werden nicht erfunden.',
      evaluationCriteria: [
        'Sachliche Richtigkeit',
        'Vollständigkeit',
        'Keine erfundenen Angaben',
        'Einhaltung des Ausgabeformats',
      ],
    },
    knowledgeQuestions: [
      {
        question: 'Warum sollte ein Agent mit bekannten Ergebnissen getestet werden?',
        options: [
          'Damit er schneller antwortet.',
          'Damit sich seine Antworten mit einer überprüfbaren Erwartung vergleichen lassen.',
          'Damit er automatisch zusätzliche Berechtigungen erhält.',
          'Damit keine weiteren Tests erforderlich sind.',
        ],
        correctIndex: 1,
        explanation:
          'Ein bekanntes Ergebnis ermöglicht die objektive Prüfung, ob der Agent die Aufgabe korrekt erfüllt.',
      },
      {
        question: 'Was sollte nach einer Änderung der Agentenanweisung passieren?',
        options: [
          'Der Agent wird sofort veröffentlicht.',
          'Alle bisherigen Tests werden gelöscht.',
          'Die Änderung wird dokumentiert und der Agent erneut getestet.',
          'Die Ergebnisse werden grundsätzlich als richtig betrachtet.',
        ],
        correctIndex: 2,
        explanation:
          'Erneute Tests zeigen, ob die Änderung geholfen hat und ob bestehende Funktionen weiterhin korrekt arbeiten.',
      },
      {
        question: 'Wie sollte ein Agent mit einer unbekannten Frist umgehen?',
        options: [
          'Eine plausible Frist erfinden.',
          'Immer den nächsten Werktag einsetzen.',
          'Die Aufgabe ignorieren.',
          'Die Frist als unbekannt kennzeichnen oder nachfragen.',
        ],
        correctIndex: 3,
        explanation:
          'Nicht vorhandene Informationen dürfen nicht als Tatsachen ausgegeben werden.',
      },
    ],
    commonErrors: [
      'Nur einen einzigen Testfall verwenden.',
      'Antworten ausschließlich nach sprachlicher Qualität beurteilen.',
      'Fehler nicht dokumentieren.',
      'Nach einer Korrektur nicht erneut testen.',
      'Unbekannte Informationen als bestätigte Fakten behandeln.',
    ],
    limitations: [
      'Ein erfolgreicher Test garantiert keine fehlerfreien zukünftigen Antworten.',
      'Automatische Bewertungen ersetzen keine fachliche Kontrolle.',
    ],
    publicLearningResources: [
      {
        title: 'Erstellen eines neuen Agents in Copilot Studio',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/build-new-agent',
      },
    ],
    reviewStatusLabel: 'Fachlich vorbereitet (Freigabe ausstehend)',
    reviewNotes:
      'Öffentliche Lernprinzipien zur Qualitätssicherung von Agenten ohne interne Falldaten.',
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
  },
];
