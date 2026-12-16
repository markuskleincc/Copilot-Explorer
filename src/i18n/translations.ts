export type AppLanguage = 'de' | 'en' | 'fr';

export interface UiTranslations {
  nav: {
    home: string;
    finder: string;
    compare: string;
    library: string;
    workbench: string;
    labs: string;
    quiz: string;
    governance: string;
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    badge: string;
    claim: string;
    subtitle: string;
    ctaFinder: string;
    ctaCompare: string;
    ctaPaths: string;
    ctaQuiz: string;
    ctaLibrary: string;
    ctaWorkbench: string;
    designedBy: string;
  };
  home: {
    impulseTagPrefix: string;
    nextImpulse: string;
    openModule: string;
    workbenchTag: string;
    workbenchTitle: string;
    workbenchDesc: string;
    workbenchCta: string;
    toolsHeading: string;
    toolsSubtitle: string;
    filterAll: string;
    filterImmediate: string;
    filterRollout: string;
    filterExtended: string;
    whatBetter: string;
    detailsBtn: string;
    recipesEyebrow: string;
    recipesHeading: string;
    recipesSubtitle: string;
    recipesAllBtn: string;
    recipeResultLabel: string;
    recipeStartBtn: string;
    kikaEyebrow: string;
    kikaHeading: string;
    kikaSubtitle: string;
    kikaAllBtn: string;
    kikaOpenUnit: string;
    pathHeading: string;
    pathSubtitle: string;
    pathCta: string;
  };
  finder: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    doneLabel: string;
    stepOf: string;
    q1Title: string;
    q2Title: string;
    q3Title: string;
    back: string;
    restart: string;
    recommendedBadge: string;
    practiceExample: string;
    nextStep: string;
    advantages: string;
    limitations: string;
    prerequisites: string;
    alternatives: string;
    compareBtn: string;
    moreBtn: string;
    docsBtn: string;
  };
  compare: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    onlyDifferences: string;
    searchPlaceholder: string;
    summaryTitle: string;
    differencesFound: string;
    commonalitiesPrefix: string;
    allDifferent: string;
    empty: string;
    criterionCol: string;
    differenceBadge: string;
  };
  library: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    randomBtn: string;
    searchPlaceholder: string;
    empty: string;
    openUnit: string;
    backToLibrary: string;
    deNotice: string;
  };
  workbench: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    topicLabel: string;
    topicPlaceholder: string;
    goalLabel: string;
    audienceLabel: string;
    formatLabel: string;
    guardsLabel: string;
    previewTitle: string;
    reset: string;
    copyBtn: string;
    copiedBtn: string;
  };
  labs: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    tabRecipes: string;
    tabModules: string;
    progressPrefix: string;
    progressSuffix: string;
    tipPrefix: string;
    deNotice: string;
  };
  quiz: {
    eyebrow: string;
    heading: string;
    randomRound: string;
    questionsWord: string;
    questionWord: string;
    ofWord: string;
    topicWord: string;
    checkAnswer: string;
    nextQuestion: string;
    showResult: string;
    restart: string;
    newRandomRound: string;
    completedEyebrow: string;
    right: string;
    wrong: string;
  };
  governance: {
    eyebrow: string;
    heading: string;
    statusPrefix: string;
    baselineDate: string;
    statusLabel: string;
    lastReview: string;
    nextReview: string;
    sourcesHeading: string;
  };
  footer: {
    versionLabel: string;
    baselineLabel: string;
    nextReviewLabel: string;
    privacyBadge: string;
    sourcesLink: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, UiTranslations> = {
  de: {
    nav: {
      home: 'Start',
      finder: 'Werkzeugfinder',
      compare: 'Vergleich',
      library: 'KiKA-Lernbibliothek',
      workbench: 'Prompt-Vorlagen',
      labs: 'Praxislabor',
      quiz: 'Wissenscheck',
      governance: 'Quellen & Stand',
      skipToContent: 'Direkt zum Hauptinhalt springen',
      openMenu: 'Menü öffnen',
      closeMenu: 'Menü schließen',
    },
    hero: {
      badge: 'Digital Fitness Arena · Microsoft 365 Copilot',
      claim: 'Welches Copilot-Werkzeug passt zu deiner Aufgabe?',
      subtitle:
        'Entdecke die gesamte Microsoft 365 Copilot-Werkzeugwelt – von sofort nutzbaren Funktionen bis zu kommenden Rollout-Features. Vergleiche Möglichkeiten, teste dein Wissen und baue bessere Prompts.',
      ctaFinder: 'Aufgabe finden',
      ctaCompare: 'Werkzeug vergleichen',
      ctaPaths: 'Rollenpfade',
      ctaQuiz: 'Wissen testen',
      ctaLibrary: 'Wissensbibliothek',
      ctaWorkbench: 'Prompt-Baukasten',
      designedBy: 'Designed by',
    },
    home: {
      impulseTagPrefix: 'Impuls für deine Praxis',
      nextImpulse: 'Nächster Impuls',
      openModule: 'Passende KiKA-Lerneinheit öffnen',
      workbenchTag: 'Sofort anwenden',
      workbenchTitle: 'Prompt-Vorlagen',
      workbenchDesc:
        'Stelle dir in 4 Klicks einen strukturierten, kopierbaren Profi-Prompt inkl. Qualitätsregeln zusammen.',
      workbenchCta: 'Vorlagen öffnen',
      toolsHeading: 'Copilot-Werkzeuglandschaft im Überblick',
      toolsSubtitle:
        'Entdecke sofort nutzbare Werkzeuge sowie Funktionen im Rollout – inklusive „Was kann das besser?“ und ehrlichem Verfügbarkeitsstatus.',
      filterAll: 'Alle Werkzeuge',
      filterImmediate: 'Sofort nutzbar',
      filterRollout: 'Rollout / Vorschau (vorab einlesen)',
      filterExtended: 'Erweiterte Option',
      whatBetter: 'Was kann das besser?',
      detailsBtn: 'Details & Voraussetzungen',
      recipesEyebrow: 'Sofort mitmachen · Statt trockener Theorie',
      recipesHeading: 'Praxis-Rezepte zum direkten Nachbauen',
      recipesSubtitle:
        'Kein „Hello World“, keine 3-Seiten-Texte: Echte Büro-Aufgaben mit Vorher → Nachher und 1-Klick-Prompt.',
      recipesAllBtn: 'Alle Rezepte im Praxislabor',
      recipeResultLabel: 'Ergebnis nach 90 Sek.:',
      recipeStartBtn: 'Jetzt Schritt für Schritt nachbauen',
      kikaEyebrow: 'KiKA-Wissensbibliothek',
      kikaHeading: 'Aktuelle KiKA-Lerneinheiten',
      kikaSubtitle:
        'Kompakte Nachschlagewerke mit Praxisbeispielen, kopierbaren Prompts, Übungen und Kurz-Checks.',
      kikaAllBtn: 'Alle Module öffnen',
      kikaOpenUnit: 'Lerneinheit öffnen',
      pathHeading: 'Dein Lernpfad in der Digital Fitness Arena',
      pathSubtitle: 'Entdecken. Vergleichen. Verstehen. Anwenden.',
      pathCta: 'Direkt ins Praxislabor',
    },
    finder: {
      eyebrow: 'Interaktiver Werkzeugfinder',
      heading: 'In maximal 3 Schritten zum passenden Copilot-Werkzeug',
      subtitle:
        'Deterministische Empfehlung ohne Zufallsantworten – basierend auf deiner Arbeitsweise und deinem Ziel.',
      doneLabel: 'Empfehlung ermittelt',
      stepOf: 'Schritt',
      q1Title: 'Was möchtest du konkret erreichen?',
      q2Title: 'Frage 2: Was möchtest du hauptsächlich erreichen?',
      q3Title:
        'Frage 3: Sollen die Ergebnisse privat bleiben oder gemeinsam bearbeitet werden?',
      back: 'Zurück',
      restart: 'Neu starten',
      recommendedBadge: 'Empfohlenes Werkzeug',
      practiceExample: 'Passendes Praxisbeispiel',
      nextStep: 'Konkreter nächster Schritt',
      advantages: 'Wichtigste Vorteile',
      limitations: 'Bekannte Einschränkungen',
      prerequisites: 'Voraussetzungen',
      alternatives: 'Alternative im Blick',
      compareBtn: 'Alternative vergleichen',
      moreBtn: 'Mehr erfahren (Praxislabor)',
      docsBtn: 'Microsoft-Doku',
    },
    compare: {
      eyebrow: 'Interaktiver Funktionsvergleich',
      heading: 'Copilot-Werkzeuge direkt vergleichen',
      subtitle:
        'Wähle Werkzeuge und Kriterien aus. Unterschiede werden hervorgehoben, nicht sicher belegte Funktionen klar als „Nicht verifiziert“ markiert.',
      onlyDifferences: 'Nur Unterschiede anzeigen',
      searchPlaceholder: 'Kriterium oder Funktion suchen...',
      summaryTitle: 'Zusammenfassung der Auswahl',
      differencesFound: 'Unterschiede erkannt',
      commonalitiesPrefix: 'Gemeinsamkeiten bei:',
      allDifferent:
        'Die ausgewählten Werkzeuge unterscheiden sich in allen verglichenen Kriterien.',
      empty: 'Keine Kriterien für die aktuelle Filterung gefunden.',
      criterionCol: 'Kriterium',
      differenceBadge: 'Unterschied',
    },
    library: {
      eyebrow: 'KiKA-Wissensbibliothek · Nachschlagewerk',
      heading: 'Copilot-Wissensbibliothek',
      subtitle:
        'Kompakte, öffentlich freigegebene Lerneinheiten mit Praxisbeispielen, Übungen und Kurz-Checks.',
      randomBtn: 'Überraschungs-Modul öffnen',
      searchPlaceholder: 'Thema, Kategorie oder ID suchen...',
      empty: 'Keine passenden Lerneinheiten gefunden.',
      openUnit: 'Lerneinheit öffnen',
      backToLibrary: 'Zurück zur Wissensbibliothek',
      deNotice: '',
    },
    workbench: {
      eyebrow: 'Prompt-Baukasten · 100 % lokal',
      heading: 'Profi-Prompts per Klick zusammenstellen',
      subtitle:
        'Wähle Ziel, Zielgruppe, Format und Qualitätsregeln – und kopiere dir sofort einen strukturierten Prompt für Microsoft 365 Copilot.',
      topicLabel: '1. Worum geht es? (optional, keine vertraulichen Daten eingeben)',
      topicPlaceholder: 'z. B. Einführung einer neuen Wissensdatenbank',
      goalLabel: '2. Was möchtest du erreichen?',
      audienceLabel: '3. Für wen ist das Ergebnis?',
      formatLabel: '4. Welches Ausgabeformat?',
      guardsLabel: '5. Qualitäts- & Sicherheitsregeln',
      previewTitle: 'Dein fertiger Prompt',
      reset: 'Zurücksetzen',
      copyBtn: 'Prompt kopieren',
      copiedBtn: 'In Zwischenablage kopiert!',
    },
    labs: {
      eyebrow: 'Interaktives Praxislabor',
      heading: 'Sofort-Rezepte & geführte Lernmodule',
      subtitle:
        'Direkt nachbauen mit Vorher → Nachher und 1-Klick-Prompts – alles lokal im Browser simuliert.',
      tabRecipes: 'Sofort-Rezepte',
      tabModules: 'Geführte Lernmodule',
      progressPrefix: 'Dein Mitmach-Fortschritt in dieser Sitzung:',
      progressSuffix: 'Rezepten ausprobiert',
      tipPrefix:
        'Tipp: Prompt kopieren, direkt in Copilot einfügen und danach hier abhaken.',
      deNotice: '',
    },
    quiz: {
      eyebrow: 'Wissenscheck',
      heading: 'Teste dein Copilot-Wissen',
      randomRound: 'Zufallsrunde',
      questionsWord: 'Fragen',
      questionWord: 'Frage',
      ofWord: 'von',
      topicWord: 'Thema',
      checkAnswer: 'Antwort prüfen',
      nextQuestion: 'Nächste Frage',
      showResult: 'Ergebnis anzeigen',
      restart: 'Neu starten',
      newRandomRound: 'Neue Zufallsrunde starten',
      completedEyebrow: 'Wissenscheck abgeschlossen',
      right: 'Richtig!',
      wrong: 'Nicht ganz richtig',
    },
    governance: {
      eyebrow: 'Aktualität, Versionierung & Quellen',
      heading: 'Transparenz über Produktstand und Faktenprüfung',
      statusPrefix: 'Aktualitätsstatus:',
      baselineDate: 'Fachlicher Ausgangsstand',
      statusLabel: 'Status',
      lastReview: 'Letzte fachliche Prüfung',
      nextReview: 'Nächste geplante Prüfung',
      sourcesHeading: 'Quellenverzeichnis',
    },
    footer: {
      versionLabel: 'Version',
      baselineLabel: 'Fachlicher Ausgangsstand',
      nextReviewLabel: 'Nächste geplante Prüfung',
      privacyBadge: '100 % lokal · Keine Cookies · Keine Telemetrie',
      sourcesLink: 'Quellen & Aktualitätsstatus',
    },
  },
  en: {
    nav: {
      home: 'Home',
      finder: 'Tool Finder',
      compare: 'Compare',
      library: 'Knowledge Library',
      workbench: 'Prompt Builder',
      labs: 'Practice Lab',
      quiz: 'Knowledge Check',
      governance: 'Sources & Status',
      skipToContent: 'Skip to main content',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      badge: 'Digital Fitness Arena · Microsoft 365 Copilot',
      claim: 'Which Copilot tool fits your task?',
      subtitle:
        'Explore the Microsoft 365 Copilot ecosystem – from immediately available features to upcoming rollout tools. Compare capabilities, test your knowledge, and craft better prompts.',
      ctaFinder: 'Find tool',
      ctaCompare: 'Compare features',
      ctaPaths: 'Role paths',
      ctaQuiz: 'Test knowledge',
      ctaLibrary: 'Knowledge Library',
      ctaWorkbench: 'Prompt Builder',
      designedBy: 'Designed by',
    },
    home: {
      impulseTagPrefix: 'Daily Practice Impulse',
      nextImpulse: 'Next impulse',
      openModule: 'Open matching KiKA module',
      workbenchTag: 'Use right away',
      workbenchTitle: 'Prompt Builder',
      workbenchDesc:
        'Assemble a structured, ready-to-copy pro prompt including quality guardrails in 4 clicks.',
      workbenchCta: 'Open Prompt Builder',
      toolsHeading: 'Copilot Tool Landscape at a Glance',
      toolsSubtitle:
        'Discover immediately available tools and upcoming rollout features – including “What does it do better?” and honest availability status.',
      filterAll: 'All tools',
      filterImmediate: 'Available now',
      filterRollout: 'Rollout / Preview (read ahead)',
      filterExtended: 'Extended option',
      whatBetter: 'What does it do better?',
      detailsBtn: 'Details & prerequisites',
      recipesEyebrow: 'Hands-on · Skip the theory',
      recipesHeading: 'Practice Recipes to Try Immediately',
      recipesSubtitle:
        'No “Hello World”, no 3-page essays: real office tasks with Before → After and a 1-click prompt.',
      recipesAllBtn: 'All recipes in Practice Lab',
      recipeResultLabel: 'Result in 90 sec:',
      recipeStartBtn: 'Try step by step',
      kikaEyebrow: 'KiKA Knowledge Library',
      kikaHeading: 'Current KiKA Learning Units',
      kikaSubtitle:
        'Compact reference guides with practical examples, copyable prompts, exercises, and quick checks.',
      kikaAllBtn: 'Open all modules',
      kikaOpenUnit: 'Open learning unit',
      pathHeading: 'Your Learning Path in the Digital Fitness Arena',
      pathSubtitle: 'Discover. Compare. Understand. Apply.',
      pathCta: 'Go to Practice Lab',
    },
    finder: {
      eyebrow: 'Interactive Tool Finder',
      heading: 'Find the right Copilot tool in at most 3 steps',
      subtitle:
        'Deterministic recommendation without random guesses – based on how you work and your goal.',
      doneLabel: 'Recommendation ready',
      stepOf: 'Step',
      q1Title: 'What do you want to achieve?',
      q2Title: 'Question 2: What is your primary goal?',
      q3Title:
        'Question 3: Should results stay private or be edited collaboratively?',
      back: 'Back',
      restart: 'Restart',
      recommendedBadge: 'Recommended tool',
      practiceExample: 'Matching practice example',
      nextStep: 'Concrete next step',
      advantages: 'Key advantages',
      limitations: 'Known limitations',
      prerequisites: 'Prerequisites',
      alternatives: 'Alternative to consider',
      compareBtn: 'Compare alternative',
      moreBtn: 'Learn more (Practice Lab)',
      docsBtn: 'Microsoft Docs',
    },
    compare: {
      eyebrow: 'Interactive Feature Comparison',
      heading: 'Compare Copilot tools side by side',
      subtitle:
        'Select tools and filter criteria. Differences are highlighted; unverified capabilities are clearly marked.',
      onlyDifferences: 'Show differences only',
      searchPlaceholder: 'Search criterion or feature...',
      summaryTitle: 'Selection summary',
      differencesFound: 'differences detected',
      commonalitiesPrefix: 'Commonalities:',
      allDifferent: 'The selected tools differ across all compared criteria.',
      empty: 'No criteria match the current filter.',
      criterionCol: 'Criterion',
      differenceBadge: 'Difference',
    },
    library: {
      eyebrow: 'KiKA Knowledge Library · Reference',
      heading: 'Copilot Knowledge Library',
      subtitle:
        'Compact, publicly cleared learning units with practical examples, exercises, and quick checks.',
      randomBtn: 'Open random module',
      searchPlaceholder: 'Search topic, category, or ID...',
      empty: 'No matching learning units found.',
      openUnit: 'Open learning unit',
      backToLibrary: 'Back to Knowledge Library',
      deNotice:
        'Note: Detailed KiKA learning units are currently maintained in German.',
    },
    workbench: {
      eyebrow: 'Prompt Builder · 100% local',
      heading: 'Build structured pro prompts in clicks',
      subtitle:
        'Choose goal, audience, format, and quality guardrails – and copy a structured prompt for Microsoft 365 Copilot.',
      topicLabel: '1. What is it about? (optional, do not enter confidential data)',
      topicPlaceholder: 'e.g. Rollout of a new internal knowledge base',
      goalLabel: '2. What do you want to achieve?',
      audienceLabel: '3. Who is the audience?',
      formatLabel: '4. Desired output format?',
      guardsLabel: '5. Quality & safety guardrails',
      previewTitle: 'Your ready-to-use prompt',
      reset: 'Reset',
      copyBtn: 'Copy prompt',
      copiedBtn: 'Copied to clipboard!',
    },
    labs: {
      eyebrow: 'Interactive Practice Lab',
      heading: 'Hands-on Recipes & Guided Modules',
      subtitle:
        'Try right away with Before → After previews and 1-click prompts – simulated locally in your browser.',
      tabRecipes: 'Quick Recipes',
      tabModules: 'Guided Modules',
      progressPrefix: 'Your session progress:',
      progressSuffix: 'recipes completed',
      tipPrefix: 'Tip: Copy the prompt, run it in Copilot, and check it off here.',
      deNotice:
        'Note: Recipe prompts and guided module texts are currently maintained in German.',
    },
    quiz: {
      eyebrow: 'Knowledge Check',
      heading: 'Test your Copilot knowledge',
      randomRound: 'Random round',
      questionsWord: 'questions',
      questionWord: 'Question',
      ofWord: 'of',
      topicWord: 'Topic',
      checkAnswer: 'Check answer',
      nextQuestion: 'Next question',
      showResult: 'Show result',
      restart: 'Restart',
      newRandomRound: 'Start new random round',
      completedEyebrow: 'Knowledge Check completed',
      right: 'Correct!',
      wrong: 'Not quite right',
    },
    governance: {
      eyebrow: 'Freshness, Versioning & Sources',
      heading: 'Transparency on product status and fact-checking',
      statusPrefix: 'Freshness status:',
      baselineDate: 'Baseline date',
      statusLabel: 'Status',
      lastReview: 'Last technical review',
      nextReview: 'Next scheduled review',
      sourcesHeading: 'Source directory',
    },
    footer: {
      versionLabel: 'Version',
      baselineLabel: 'Baseline',
      nextReviewLabel: 'Next review',
      privacyBadge: '100% local · No cookies · No telemetry',
      sourcesLink: 'Sources & freshness status',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      finder: 'Sélecteur d’outil',
      compare: 'Comparateur',
      library: 'Bibliothèque',
      workbench: 'Atelier Prompt',
      labs: 'Laboratoire',
      quiz: 'Quiz',
      governance: 'Sources & Statut',
      skipToContent: 'Aller au contenu principal',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    hero: {
      badge: 'Digital Fitness Arena · Microsoft 365 Copilot',
      claim: 'Quel outil Copilot correspond à votre tâche ?',
      subtitle:
        'Découvrez l’écosystème Microsoft 365 Copilot – des fonctions déjà disponibles aux nouveautés en cours de déploiement. Comparez, testez vos connaissances et créez de meilleurs prompts.',
      ctaFinder: 'Trouver un outil',
      ctaCompare: 'Comparer les fonctions',
      ctaPaths: 'Parcours de rôle',
      ctaQuiz: 'Tester mes connaissances',
      ctaLibrary: 'Bibliothèque',
      ctaWorkbench: 'Atelier Prompt',
      designedBy: 'Designed by',
    },
    home: {
      impulseTagPrefix: 'Conseil pratique du jour',
      nextImpulse: 'Conseil suivant',
      openModule: 'Ouvrir le module KiKA associé',
      workbenchTag: 'Application immédiate',
      workbenchTitle: 'Atelier Prompt',
      workbenchDesc:
        'Composez en 4 clics un prompt structuré prêt à copier avec des règles de qualité.',
      workbenchCta: 'Ouvrir l’atelier',
      toolsHeading: 'Panorama des outils Copilot',
      toolsSubtitle:
        'Explorez les outils disponibles dès aujourd’hui et ceux en déploiement – avec « Qu’apporte-t-il de plus ? » et un statut transparent.',
      filterAll: 'Tous les outils',
      filterImmediate: 'Disponible',
      filterRollout: 'Déploiement / Aperçu',
      filterExtended: 'Option avancée',
      whatBetter: 'Qu’apporte-t-il de plus ?',
      detailsBtn: 'Détails & prérequis',
      recipesEyebrow: 'Pratique immédiate · Sans théorie inutile',
      recipesHeading: 'Recettes pratiques à reproduire',
      recipesSubtitle:
        'Pas de « Hello World » : de vrais cas bureautiques avec Avant → Après et prompt en 1 clic.',
      recipesAllBtn: 'Toutes les recettes au laboratoire',
      recipeResultLabel: 'Résultat en 90 s :',
      recipeStartBtn: 'Reproduire étape par étape',
      kikaEyebrow: 'Bibliothèque KiKA',
      kikaHeading: 'Unités d’apprentissage KiKA actuelles',
      kikaSubtitle:
        'Fiches synthétiques avec cas pratiques, prompts copiables, exercices et mini-quiz.',
      kikaAllBtn: 'Ouvrir tous les modules',
      kikaOpenUnit: 'Ouvrir le module',
      pathHeading: 'Votre parcours dans la Digital Fitness Arena',
      pathSubtitle: 'Découvrir. Comparer. Comprendre. Appliquer.',
      pathCta: 'Accéder au laboratoire',
    },
    finder: {
      eyebrow: 'Sélecteur d’outil interactif',
      heading: 'Trouvez le bon outil Copilot en 3 étapes maximum',
      subtitle:
        'Recommandation déterministe sans réponse aléatoire – selon votre mode de travail et votre objectif.',
      doneLabel: 'Recommandation prête',
      stepOf: 'Étape',
      q1Title: 'Que souhaitez-vous accomplir concrètement ?',
      q2Title: 'Question 2 : Quel est votre objectif principal ?',
      q3Title:
        'Question 3 : Les résultats doivent-ils rester privés ou être coédités ?',
      back: 'Retour',
      restart: 'Recommencer',
      recommendedBadge: 'Outil recommandé',
      practiceExample: 'Exemple pratique adapté',
      nextStep: 'Prochaine étape concrète',
      advantages: 'Principaux avantages',
      limitations: 'Limites connues',
      prerequisites: 'Prérequis',
      alternatives: 'Alternative à considérer',
      compareBtn: 'Comparer les alternatives',
      moreBtn: 'En savoir plus (Laboratoire)',
      docsBtn: 'Docs Microsoft',
    },
    compare: {
      eyebrow: 'Comparateur dynamique',
      heading: 'Comparer les outils Copilot',
      subtitle:
        'Sélectionnez les outils et filtrez les critères. Les différences sont mises en évidence et les points non vérifiés signalés.',
      onlyDifferences: 'Afficher uniquement les différences',
      searchPlaceholder: 'Rechercher un critère ou une fonction...',
      summaryTitle: 'Résumé de la sélection',
      differencesFound: 'différences détectées',
      commonalitiesPrefix: 'Points communs :',
      allDifferent:
        'Les outils sélectionnés diffèrent sur tous les critères comparés.',
      empty: 'Aucun critère ne correspond au filtre actuel.',
      criterionCol: 'Critère',
      differenceBadge: 'Différence',
    },
    library: {
      eyebrow: 'Bibliothèque KiKA · Référentiel',
      heading: 'Bibliothèque de connaissances Copilot',
      subtitle:
        'Modules courts et publics avec exemples pratiques, exercices et mini-quiz.',
      randomBtn: 'Ouvrir un module aléatoire',
      searchPlaceholder: 'Rechercher un thème, une catégorie ou un ID...',
      empty: 'Aucun module trouvé.',
      openUnit: 'Ouvrir le module',
      backToLibrary: 'Retour à la bibliothèque',
      deNotice:
        'Remarque : les contenus détaillés des modules KiKA sont actuellement rédigés en allemand.',
    },
    workbench: {
      eyebrow: 'Atelier Prompt · 100 % local',
      heading: 'Construire des prompts structurés en quelques clics',
      subtitle:
        'Choisissez objectif, public, format et règles qualité – puis copiez un prompt structuré pour Microsoft 365 Copilot.',
      topicLabel: '1. Quel est le sujet ? (optionnel, sans données confidentielles)',
      topicPlaceholder: 'ex. Déploiement d’une base de connaissances',
      goalLabel: '2. Que souhaitez-vous obtenir ?',
      audienceLabel: '3. Pour quel public ?',
      formatLabel: '4. Quel format de sortie ?',
      guardsLabel: '5. Règles qualité & sécurité',
      previewTitle: 'Votre prompt prêt à l’emploi',
      reset: 'Réinitialiser',
      copyBtn: 'Copier le prompt',
      copiedBtn: 'Copié dans le presse-papiers !',
    },
    labs: {
      eyebrow: 'Laboratoire pratique interactif',
      heading: 'Recettes rapides & modules guidés',
      subtitle:
        'À reproduire immédiatement avec aperçu Avant → Après et prompts en 1 clic.',
      tabRecipes: 'Recettes rapides',
      tabModules: 'Modules guidés',
      progressPrefix: 'Votre progression sur cette session :',
      progressSuffix: 'recettes testées',
      tipPrefix:
        'Astuce : copiez le prompt, testez-le dans Copilot puis cochez-le ici.',
      deNotice:
        'Remarque : les textes détaillés des recettes et modules guidés sont actuellement rédigés en allemand.',
    },
    quiz: {
      eyebrow: 'Quiz de connaissances',
      heading: 'Testez vos connaissances Copilot',
      randomRound: 'Série aléatoire',
      questionsWord: 'questions',
      questionWord: 'Question',
      ofWord: 'sur',
      topicWord: 'Thème',
      checkAnswer: 'Vérifier la réponse',
      nextQuestion: 'Question suivante',
      showResult: 'Afficher le résultat',
      restart: 'Recommencer',
      newRandomRound: 'Nouvelle série aléatoire',
      completedEyebrow: 'Quiz terminé',
      right: 'Correct !',
      wrong: 'Pas tout à fait',
    },
    governance: {
      eyebrow: 'Actualité, Versioning & Sources',
      heading: 'Transparence sur le statut produit et la vérification',
      statusPrefix: 'Statut d’actualité :',
      baselineDate: 'Date de référence',
      statusLabel: 'Statut',
      lastReview: 'Dernière révision technique',
      nextReview: 'Prochaine révision prévue',
      sourcesHeading: 'Répertoire des sources',
    },
    footer: {
      versionLabel: 'Version',
      baselineLabel: 'Référence',
      nextReviewLabel: 'Prochaine révision',
      privacyBadge: '100 % local · Sans cookies · Sans télémétrie',
      sourcesLink: 'Sources & statut d’actualité',
    },
  },
};
