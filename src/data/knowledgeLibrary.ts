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
];
