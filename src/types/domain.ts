export type ToolId = 'projects' | 'notebooks' | 'workspaces';

export type CatalogToolId =
  | ToolId
  | 'cowork'
  | 'agent-builder'
  | 'copilot-studio'
  | 'facilitator-loop'
  | 'skills-plugins'
  | 'researcher'
  | 'analyst'
  | 'copilot-pages';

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
  sourceIds: string[];
  relatedLibraryId?: string;
}

export type WorkMode = 'solo' | 'team' | 'hybrid';

export type PrimaryGoal =
  | 'organize_chats'
  | 'analyze_docs'
  | 'coedit_docs'
  | 'develop_concept'
  | 'collect_knowledge'
  | 'recurring_tasks';

export type SharingIntent = 'stay_private' | 'share_later' | 'team_collab';

export interface FinderAnswers {
  workMode?: WorkMode;
  primaryGoal?: PrimaryGoal;
  sharingIntent?: SharingIntent;
}

export interface FinderOption<T extends string> {
  value: T;
  label: string;
  description: string;
}

export interface FinderAlternative {
  toolId: ToolId | 'combination';
  name: string;
  reason: string;
}

export interface FinderRecommendation {
  id: string;
  recommendedTool: string;
  toolIds: ToolId[];
  isCombination: boolean;
  reasoning: string;
  practiceExample: string;
  advantages: string[];
  limitations: string[];
  prerequisites: string[];
  nextStep: string;
  officialDocUrl: string;
  sourceIds: string[];
  alternatives: FinderAlternative[];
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
  values: Record<ToolId, ComparisonCell>;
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
  relatedTools: ToolId[];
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
}

export interface PracticeRecipe {
  id: string;
  title: string;
  toolName: string;
  timeSavedLabel: string;
  difficulty: 'Sofort-Start' | 'Routine' | 'Profi-Tipp';
  situation: string;
  beforeExample: string;
  afterExample: string[];
  copyPrompt: string;
  steps: string[];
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
