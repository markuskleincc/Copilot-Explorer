import deRaw from './messages/de.json';
import enRaw from './messages/en.json';
import frRaw from './messages/fr.json';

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
  ui: Record<string, string>;
}

function mergeFallback(base: unknown, override: unknown): unknown {
  if (typeof base === 'string') {
    return typeof override === 'string' && override.trim().length > 0 ? override : base;
  }
  if (Array.isArray(base)) {
    return Array.isArray(override) ? override : base;
  }
  if (base && typeof base === 'object') {
    const result: Record<string, unknown> = {};
    const source = base as Record<string, unknown>;
    const candidate =
      override && typeof override === 'object'
        ? (override as Record<string, unknown>)
        : {};
    for (const key of Object.keys(source)) {
      result[key] = mergeFallback(source[key], candidate[key]);
    }
    return result;
  }
  return base;
}

const de = deRaw as unknown as UiTranslations;
const en = mergeFallback(de, enRaw) as UiTranslations;
const fr = mergeFallback(de, frRaw) as UiTranslations;

export const TRANSLATIONS: Record<AppLanguage, UiTranslations> = {
  de,
  en,
  fr,
};
