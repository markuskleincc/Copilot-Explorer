import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { QuizView } from '../components/QuizView';
import { LanguageProvider } from '../i18n/LanguageContext';

describe('Rollen-Quiz', () => {
  it('startet mit der vorgegebenen Fragenmenge', () => {
    render(
      <LanguageProvider>
        <QuizView
          onOpenLab={vi.fn()}
          initialQuestionIds={['q21', 'q22', 'q23']}
        />
      </LanguageProvider>
    );

    expect(screen.getByText('Rollen-Quiz · 3 Fragen')).toBeInTheDocument();
    expect(screen.getByText(/Frage 1 von 3/)).toBeInTheDocument();
  });
});
