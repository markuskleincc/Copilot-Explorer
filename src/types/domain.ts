export type ToolId = 'projects' | 'notebooks' | 'workspaces';

export type CopilotAppToolId =
  | 'copilot-chat'
  | 'copilot-word'
  | 'copilot-excel'
  | 'copilot-powerpoint'
  | 'copilot-outlook'
  | 'copilot-teams'
  | 'copilot-loop'
  | 'copilot-sharepoint'
  | 'copilot-onenote'
  | 'copilot-planner'
  | 'github-copilot';

export type CatalogToolId =
  | ToolId
  | 'cowork'
  | 'agent-builder'
  | 'copilot-studio'
  | 'facilitator-loop'
  | 'skills-plugins'
  | 'researcher'
  | 'analyst'
  | 'copilot-pages'
  | CopilotAppToolId;

export type AvailabilityCategory = 'sofort' | 'rollout' | 'erweitert';

export type VerificationStatus =
  | 'BESTÄTIGT'
  | 'IN PRÜFUNG'
  | 'NICHT VERIFIZIERT'
  | 'VERALTET';

export type SourceCategory =
  | 'offiziell'
  | 'einschraenkung'
  | 'rollout'
  | 'nutzerbericht';

export interface SourceEntry {
  id: string;
  title: string;
  publisher: string;
  url: string;
  sourceDate: string;
  reviewedDate: string | null;
  status: VerificationStatus;
  category: SourceCategory;
  summary: string;
}

export interface ProductSynergy {
  toolId: CatalogToolId;
  name: string;
  howTheyConnect: string;
}

export interface ProductDeepDive {
  /** Exakter Klickpfad, um die Funktion zu erreichen. */
  accessPath: string;
  /** Kurze Antwort: Lässt sich die Funktion auch spontan live starten? */
  canStartLive: {
    allowed: boolean;
    summary: string;
  };
  /** Was sollte vorab (z. B. im Termin) vorbereitet/konfiguriert werden? */
  beforeYouStart: string[];
  /** Schritt-für-Schritt-Anleitung für die konkrete Bedienung. */
  howToUseSteps: {
    title: string;
    detail: string;
  }[];
  /** Typische Meeting- oder Nutzungseinschränkungen. */
  supportedScenariosNote?: string;
  /** Wer darf die Funktion einschalten/nutzen? */
  whoCanUse: string;
  /** Rollenvergleich: Organisator vs. Teilnehmende vs. Gäste. */
  roleBreakdown: {
    role: string;
    canDo: string;
  }[];
  /** Admin-/Tenant-Voraussetzungen für IT & Governance. */
  adminRequirements: string[];
  /** Lässt sich das Werkzeug unabhängig von anderen nutzen? */
  worksStandalone: string;
  /** Konkrete Synergien mit anderen Werkzeugen. */
  synergies: ProductSynergy[];
  /** Klare Abgrenzung zu leicht verwechselbaren Werkzeugen. */
  boundaryNote: string;
  /** Stand der Tiefenprüfung. */
  deepDiveNote?: string;
}

export interface ProductInfo {
  id: CatalogToolId;
  name: string;
  subtitle: string;
  shortDescription: string;
  primaryPurpose: string;
  whatItDoesBetter: string;
  typicalUseCase: string;
  targetAudience: string;
  availabilityCategory: AvailabilityCategory;
  keyStrengths: string[];
  knownLimitations: string[];
  prerequisites: string[];
  transitionNote?: string;
  statusBadge: string;
  officialDocUrl: string;
  freeTrainingUrl?: string;
  freeTrainingTitle?: string;
  sourceIds: string[];
  relatedLibraryId?: string;
  licenseSummary?: string;
  whenNotToUse?: string;
  deepDive?: ProductDeepDive;
}

export type FinderTask =
  | 'capture_share'
  | 'research_sources'
  | 'analyze_data'
  | 'organize_workstream'
  | 'build_automation'
  | 'delegate_tasks'
  | 'meeting_workflow'
  | 'write_document'
  | 'create_presentation'
  | 'manage_email'
  | 'team_collaboration'
  | 'plan_work'
  | 'develop_code'
  | 'ask_copilot';

export type FinderRefinement =
  | 'solo_private'
  | 'team_shared'
  | 'hybrid_handover'
  | 'm365_knowledge_agent'
  | 'external_workflow_agent'
  | 'reusable_skill'
  | 'deep_research'
  | 'strict_sources';

export interface FinderAnswers {
  task?: FinderTask;
  refinement?: FinderRefinement;
}

export interface FinderOption<T extends string> {
  value: T;
  label: string;
  description: string;
}

export interface FinderAlternative {
  toolId: CatalogToolId | 'combination';
  name: string;
  reason: string;
}

export interface FinderRecommendation {
  id: string;
  recommendedTool: string;
  toolIds: CatalogToolId[];
  isCombination: boolean;
  reasoning: string;
  practiceExample: string;
  advantages: string[];
  limitations: string[];
  prerequisites: string[];
  nextStep: string;
  officialDocUrl: string;
  freeTrainingUrl?: string;
  freeTrainingTitle?: string;
  sourceIds: string[];
  alternatives: FinderAlternative[];
  relatedRecipeId?: string;
  relatedRecipeIds?: string[];
  plainGlossary?: {
    term: string;
    explanation: string;
    howToOpen: string;
  }[];
}

export type CriterionCategory =
  | 'Grundlagen'
  | 'Zusammenarbeit'
  | 'Funktionen'
  | 'Rahmenbedingungen';

export interface ComparisonCell {
  value: string;
  verified: VerificationStatus;
  sourceId: string;
  diffKey: string;
}

export interface ComparisonCriterion {
  id: string;
  label: string;
  category: CriterionCategory;
  description: string;
  values: Record<CatalogToolId, ComparisonCell>;
}

export interface LabStep {
  id: string;
  title: string;
  instruction: string;
  simulatedAction: string;
  tip: string;
}

export interface LabModule {
  id: string;
  number: number;
  title: string;
  durationMinutes: number;
  relatedTools: CatalogToolId[];
  situation: string;
  learningGoal: string;
  prerequisites: string[];
  steps: LabStep[];
  practiceExample: string;
  commonMistakes: string[];
  expectedResult: string;
  sourceIds: string[];
}

export type QuizQuestionType = 'single' | 'multiple' | 'scenario';

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  topic: string;
  scenario?: string;
  question: string;
  options: QuizOption[];
  correctOptionIds: string[];
  explanation: string;
  recommendedLabId: string;
  sourceId: string;
}

export interface VersionMetadata {
  version: string;
  baselineDate: string;
  releaseDate: string;
  lastReviewedDate: string | null;
  nextReviewDate: string;
  statusLabel: string;
  responsibleRole: string;
  changelog: string[];
  sourceIds: string[];
}

export type FreshnessLevel = 'GREEN' | 'YELLOW' | 'RED' | 'UNVERIFIED';

export interface FreshnessEvaluation {
  level: FreshnessLevel;
  headline: string;
  description: string;
  daysUntilReview: number | null;
}

export type KnowledgeLevel = 'Einsteiger' | 'Fortgeschritten' | 'Experte';

export interface KnowledgeQuizItem {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface KnowledgeResource {
  title: string;
  provider: string;
  url: string;
}

export interface KnowledgeModule {
  id: string;
  title: string;
  category: string;
  level: KnowledgeLevel;
  estimatedMinutes: number;
  learningObjective: string;
  explanation: string;
  keyTakeaways: string[];
  practicalExample: {
    title: string;
    origin: 'kika_demonstration' | 'didactic_new';
    description: string;
    workflow: string[];
    expectedOutput?: string[];
    learningValue: string;
  };
  exercise: {
    title: string;
    origin: 'kika_demonstration' | 'didactic_new';
    instructions: string[];
    sampleLines?: string[];
    examplePrompt?: string;
    expectedResult: string;
    evaluationCriteria?: string[];
  };
  knowledgeQuestions: KnowledgeQuizItem[];
  commonErrors: string[];
  limitations: string[];
  publicLearningResources: KnowledgeResource[];
  reviewStatusLabel: string;
  reviewNotes: string;
  practicalBenefit?: string;
  whereToStart?: string;
  tipsAndTricks?: string[];
}

export type RecipeRole =
  | 'Büro & Assistenz'
  | 'Projektmanagement'
  | 'Vertrieb & Beratung'
  | 'HR & People'
  | 'IT-Admin & Support'
  | 'Software Engineering'
  | 'Finance & Controlling'
  | 'Marketing & Kommunikation';

export type RecipeLicenseTier =
  | 'Copilot Chat (Basis / Kostenlos)'
  | 'M365 Copilot Lizenz'
  | 'Copilot Studio (Credits)'
  | 'GitHub Copilot';

export interface PracticeRecipe {
  id: string;
  title: string;
  toolName: string;
  role?: RecipeRole;
  licenseTier?: RecipeLicenseTier;
  /** Unverbindlicher Erfahrungswert – kein Messergebnis. */
  timeSavedEstimate: string;
  difficulty: 'Sofort-Start' | 'Routine' | 'Profi-Tipp';
  /** Woran der Nutzer erkennt, dass das Ergebnis brauchbar ist. */
  successCriterion: string;
  /** Konkreter, unabhängig durchführbarer Prüfschritt. */
  verificationStep: string;
  /** Konkrete Anschlussaktion, damit das Rezept nicht in der Demo endet. */
  followUpAction: string;
  situation: string;
  beforeExample: string;
  afterExample: string[];
  copyPrompt: string;
  steps: string[];
  m365ClickPath?: string[];
  sampleInput?: string;
  sampleOutput?: string;
  pitfall?: string;
  learnUrl?: string;
  learnTitle?: string;
}

export interface RolePath {
  id: string;
  role: RecipeRole;
  title: string;
  goal: string;
  recipeIds: string[];
  labId: string;
  quizQuestionIds: string[];
  promptPresetIds: string[];
}

export type ContentKind =
  | 'recipe'
  | 'lab'
  | 'quiz'
  | 'knowledge'
  | 'preset'
  | 'path'
  | 'product'
  | 'criterion';

export type ContentReviewStatus = 'ausstehend' | 'geprueft' | 'veraltet';

export interface ContentSourceRef {
  title: string;
  url?: string;
}

export interface ContentGovernanceEntry {
  key: string;
  kind: ContentKind;
  title: string;
  context?: string;
  owner: string;
  version: string;
  lastReviewed: string | null;
  reviewStatus: ContentReviewStatus;
  sources: ContentSourceRef[];
}

export type AppSection =
  | 'home'
  | 'finder'
  | 'compare'
  | 'library'
  | 'workbench'
  | 'labs'
  | 'quiz'
  | 'governance';
