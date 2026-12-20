import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('Globale Schnellsuche (indiziert)', () => {
  it('findet Copilot Pages von überall auf der Seite und öffnet den Steckbrief', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', { name: 'Globale Suche öffnen' })
    );

    const searchInput = screen.getByLabelText('In allen Inhalten suchen');
    await user.type(searchInput, 'Pages');

    const dialog = screen.getByRole('dialog');
    await user.click(
      within(dialog).getByRole('button', { name: /Werkzeug.*Copilot Pages/i })
    );

    await waitFor(() => {
      const modal = screen.getByRole('dialog');
      expect(
        within(modal).getByRole('heading', { name: 'Copilot Pages' })
      ).toBeInTheDocument();
      expect(
        within(modal).getByText('Lizenz & Kosten-Einordnung')
      ).toBeInTheDocument();
      expect(
        within(modal).getByText('Wann ausdrücklich NICHT einsetzen?')
      ).toBeInTheDocument();
    });
  });

  it('findet den Vertragsagenten als Rezept und Lernmodul beim Tippen', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', { name: 'Globale Suche öffnen' })
    );

    const searchInput = screen.getByLabelText('In allen Inhalten suchen');
    await user.type(searchInput, 'Vertragsagent');

    const dialog = screen.getByRole('dialog');
    expect(
      within(dialog).getAllByText(/Vertragsagent/i).length
    ).toBeGreaterThanOrEqual(2);
    expect(within(dialog).getAllByText('Rezept').length).toBeGreaterThanOrEqual(2);
    expect(within(dialog).getAllByText('Lernmodul').length).toBeGreaterThanOrEqual(2);
  });
});
