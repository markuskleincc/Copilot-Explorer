import { describe, expect, it } from 'vitest';
import { QUIZ_QUESTIONS } from '../data/quiz';
import {
  createQuizSession,
  evaluateQuiz,
  isQuestionAnsweredCorrectly,
} from '../logic/quizEngine';

describe('quizEngine', () => {
  it('wertet Single- und Multiple-Choice-Fragen exakt aus', () => {
    const q1 = QUIZ_QUESTIONS[0];
    expect(isQuestionAnsweredCorrectly(q1, q1.correctOptionIds)).toBe(true);
    expect(isQuestionAnsweredCorrectly(q1, [])).toBe(false);

    const multi = QUIZ_QUESTIONS.find((q) => q.type === 'multiple');
    expect(multi).toBeDefined();
    if (multi) {
      expect(isQuestionAnsweredCorrectly(multi, multi.correctOptionIds)).toBe(true);
      expect(isQuestionAnsweredCorrectly(multi, [multi.correctOptionIds[0]])).toBe(
        false
      );
    }
  });

  it('berechnet Punktzahl und empfiehlt passende Lernmodule bei Fehlern', () => {
    const answers: Record<string, string[]> = {};
    for (const q of QUIZ_QUESTIONS) {
      answers[q.id] = q.correctOptionIds;
    }
    answers[QUIZ_QUESTIONS[0].id] = ['wrong'];

    const result = evaluateQuiz(QUIZ_QUESTIONS, answers);
    expect(result.correctCount).toBe(QUIZ_QUESTIONS.length - 1);
    expect(result.recommendedLabIds).toContain(QUIZ_QUESTIONS[0].recommendedLabId);
  });

  it('erstellt eine Zufallsrunde ohne Duplikate und erhält korrekte Option-IDs', () => {
    const session = createQuizSession(QUIZ_QUESTIONS, 10, () => 0.42);
    expect(session).toHaveLength(10);

    const uniqueIds = new Set(session.map((q) => q.id));
    expect(uniqueIds.size).toBe(10);

    for (const q of session) {
      expect(isQuestionAnsweredCorrectly(q, q.correctOptionIds)).toBe(true);
    }
  });
});
