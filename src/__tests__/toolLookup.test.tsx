import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('Globale Werkzeug-Suche (Werkzeug-Lexikon)', () => {
  it('findet Copilot Pages von überall auf der Seite und öffnet den Steckbrief', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', { name: 'Werkzeug-Lexikon öffnen' })
    );

    const searchInput = screen.getByLabelText('Copilot-Werkzeug suchen');
    await user.type(searchInput, 'Pages');

    await user.click(
      screen.getByRole('button', { name: /Copilot Pages/i })
    );

    await waitFor(() => {
      const dialog = screen.getByRole('dialog');
      expect(
        within(dialog).getByRole('heading', { name: 'Copilot Pages' })
      ).toBeInTheDocument();
      expect(
        within(dialog).getByText('Lizenz & Kosten-Einordnung')
      ).toBeInTheDocument();
      expect(
        within(dialog).getByText('Wann ausdrücklich NICHT einsetzen?')
      ).toBeInTheDocument();
    });
  });
});
