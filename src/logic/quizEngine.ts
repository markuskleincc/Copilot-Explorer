import type { QuizQuestion } from '../types/domain';

export type QuizAnswersMap = Record<string, string[]>;

export interface QuizEvaluationResult {
  totalQuestions: number;
  correctCount: number;
  percentage: number;
  incorrectQuestionIds: string[];
  recommendedLabIds: string[];
}

export function isQuestionAnsweredCorrectly(
  question: QuizQuestion,
  selectedOptionIds: string[] | undefined
): boolean {
  if (!selectedOptionIds || selectedOptionIds.length === 0) {
    return false;
  }

  const expected = [...question.correctOptionIds].sort();
  const actual = [...new Set(selectedOptionIds)].sort();

  if (expected.length !== actual.length) {
    return false;
  }

  return expected.every((val, index) => val === actual[index]);
}

export function evaluateQuiz(
  questions: QuizQuestion[],
  answers: QuizAnswersMap
): QuizEvaluationResult {
  if (questions.length === 0) {
    return {
      totalQuestions: 0,
      correctCount: 0,
      percentage: 0,
      incorrectQuestionIds: [],
      recommendedLabIds: [],
    };
  }

  let correctCount = 0;
  const incorrectQuestionIds: string[] = [];
  const labSet = new Set<string>();

  for (const question of questions) {
    const isCorrect = isQuestionAnsweredCorrectly(question, answers[question.id]);
    if (isCorrect) {
      correctCount += 1;
    } else {
      incorrectQuestionIds.push(question.id);
      labSet.add(question.recommendedLabId);
    }
  }

  const percentage = Math.round((correctCount / questions.length) * 100);

  return {
    totalQuestions: questions.length,
    correctCount,
    percentage,
    incorrectQuestionIds,
    recommendedLabIds: Array.from(labSet),
  };
}
