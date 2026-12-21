import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('App Integration', () => {
  it('rendert Startseite und öffnet Produktdetail-Modal', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { name: /COPILOT EXPLORER/i })).toBeInTheDocument();

    const detailButtons = screen.getAllByRole('button', {
      name: /Praxis-Leitfaden öffnen/i,
    });
    await user.click(detailButtons[0]);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('führt den Werkzeugfinder bis zur Empfehlung und unterstützt Zurück/Neustart', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Aufgabe finden/i }));
    await user.click(
      screen.getByText(/Laufendes Thema mit Dateien, Chats & Regeln organisieren/i)
    );
    await user.click(screen.getByText(/Nur ich allein \(dauerhaft privat\)/i));

    expect(screen.getByText(/Empfohlenes Werkzeug/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Copilot-Projekt' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Neu starten/i }));
    expect(screen.getByText(/Was möchtest du konkret erreichen\?/i)).toBeInTheDocument();
  });

  it('öffnet aus der Finder-Empfehlung per Deep-Link direkt das passende Praxis-Rezept', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Aufgabe finden/i }));
    await user.click(
      screen.getByText(/Meetings strukturieren, transkribieren & protokollieren/i)
    );

    expect(
      screen.getByRole('heading', { name: /Teams Transkript \+ Facilitator & Loop/i })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: /Mehr erfahren \(Praxislabor\)/i })
    );

    expect(
      screen.getByRole('heading', { name: /60-Minuten-Meeting in 90 Sekunden nachbereiten/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Direkt aus dem Werkzeugfinder geöffnet/i)
    ).toBeInTheDocument();
  });

  it('zeigt den Problem-Einstieg auf HomeView und springt per Aufgaben-Karte direkt in den Finder', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /Wobei brauchst du heute Hilfe\?/i })
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Menü öffnen/i }));
    expect(
      screen.getByRole('button', { name: /Prompt-Vorlagen/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /KiKA-Lernbibliothek/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Excel-Daten auswerten/i }));
    expect(
      screen.getByRole('heading', { name: /Analyst Agent \(oder Copilot in Excel\)/i })
    ).toBeInTheDocument();
  });

  it('startet aus dem Rollenpfad ein Rollen-Quiz', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', { name: /Rollen-Quiz starten/ })
    );

    expect(screen.getByText('Rollen-Quiz · 5 Fragen')).toBeInTheDocument();
  });

  it('öffnet aus dem Rollenpfad eine Prompt-Vorlage im Baukasten', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', { name: 'Meeting-Zusammenfassung' })
    );

    expect(document.querySelector('pre')?.textContent).toContain(
      'Wöchentliches Projektmeeting'
    );
  });
});
