import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('App Integration', () => {
  it('rendert Startseite und öffnet Produktdetail-Modal', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { name: /COPILOT EXPLORER/i })).toBeInTheDocument();

    const detailButtons = screen.getAllByRole('button', { name: /Details/i });
    await user.click(detailButtons[0]);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('führt den Werkzeugfinder bis zur Empfehlung und unterstützt Zurück/Neustart', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Werkzeug finden/i }));
    await user.click(
      screen.getByText(/Laufendes Thema mit Dateien, Chats & Regeln organisieren/i)
    );
    await user.click(screen.getByText(/Nur ich allein \(dauerhaft privat\)/i));

    expect(screen.getByText(/Empfohlenes Werkzeug/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Copilot-Projekt' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Neu starten/i }));
    expect(screen.getByText(/Was möchtest du konkret erreichen\?/i)).toBeInTheDocument();
  });
});
