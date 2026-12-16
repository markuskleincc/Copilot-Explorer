import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';
import { TRANSLATIONS } from '../i18n/translations';

describe('i18n Mehrsprachigkeit (DE/EN/FR)', () => {
  it('hat vollständige Übersetzungsschlüssel für DE, EN und FR', () => {
    const deKeys = Object.keys(TRANSLATIONS.de);
    expect(Object.keys(TRANSLATIONS.en)).toEqual(deKeys);
    expect(Object.keys(TRANSLATIONS.fr)).toEqual(deKeys);
  });

  it('schaltet die UI live zwischen Deutsch, Englisch und Französisch um', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(
      screen.getByText(/Welches Copilot-Werkzeug passt zu deiner Aufgabe\?/i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'EN' }));
    expect(
      screen.getByText(/Which Copilot tool fits your task\?/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Organized by role' })
    ).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');

    await user.click(screen.getByRole('button', { name: 'FR' }));
    expect(
      screen.getByText(/Quel outil Copilot correspond à votre tâche \?/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Organisé par rôle' })
    ).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('fr');
  });
});
