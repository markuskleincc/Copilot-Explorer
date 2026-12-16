import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { RolePathExplorer } from '../components/RolePathExplorer';

function renderExplorer() {
  const onOpenRecipe = vi.fn();
  const onOpenLab = vi.fn();
  const onStartQuiz = vi.fn();
  const onOpenPreset = vi.fn();

  render(
    <RolePathExplorer
      onOpenRecipe={onOpenRecipe}
      onOpenLab={onOpenLab}
      onStartQuiz={onStartQuiz}
      onOpenPreset={onOpenPreset}
    />
  );

  return { onOpenRecipe, onOpenLab, onStartQuiz, onOpenPreset };
}

describe('RolePathExplorer', () => {
  it('zeigt den Startpfad und öffnet Rezepte, Lernmodul, Quiz und Prompt-Vorlage', async () => {
    const user = userEvent.setup();
    const callbacks = renderExplorer();

    expect(
      screen.getByRole('heading', { name: 'Geführt nach Rolle' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Routine sicher und schnell' })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: /60-Minuten-Meeting in 90 Sekunden/ })
    );
    expect(callbacks.onOpenRecipe).toHaveBeenCalledWith('recipe-meeting-90s');

    await user.click(
      screen.getByRole('button', { name: /Ein persönliches Copilot-Projekt erstellen/ })
    );
    expect(callbacks.onOpenLab).toHaveBeenCalledWith('lab-1-personal-project');

    await user.click(
      screen.getByRole('button', { name: /Rollen-Quiz starten/ })
    );
    expect(callbacks.onStartQuiz).toHaveBeenCalledWith([
      'q13',
      'q14',
      'q15',
      'q16',
      'q19',
    ]);

    await user.click(
      screen.getByRole('button', { name: /Meeting-Zusammenfassung/ })
    );
    expect(callbacks.onOpenPreset).toHaveBeenCalledWith('preset-meeting');
  });

  it('wechselt die Rolle und zeigt passende Inhalte', async () => {
    const user = userEvent.setup();
    const callbacks = renderExplorer();

    await user.click(
      screen.getByRole('button', { name: /Finance & Controlling/ })
    );
    expect(
      screen.getByRole('heading', { name: 'Zahlen prüfen, dann berichten' })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: /Plan-Ist-Abweichungen in Excel/ })
    );
    expect(callbacks.onOpenRecipe).toHaveBeenCalledWith(
      'recipe-fin-variance-analysis'
    );
    expect(screen.getByText('0 / 3 Rezepte belegt')).toBeInTheDocument();
  });
});
