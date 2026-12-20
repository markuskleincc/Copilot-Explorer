import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { EditorialStudio } from '../components/EditorialStudio';
import { EDITORIAL_STORAGE_KEY } from '../logic/editorialStore';

function createMemoryStorage(): Storage {
  const data = new Map<string, string>();
  return {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    getItem: (key: string) => data.get(key) ?? null,
    key: (index: number) => Array.from(data.keys())[index] ?? null,
    removeItem: (key: string) => {
      data.delete(key);
    },
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
  };
}

describe('EditorialStudio (Pflegebereich Demo)', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'localStorage', {
      value: createMemoryStorage(),
      configurable: true,
    });
  });

  it('öffnet den Pflegebereich, legt einen Entwurf an, zeigt Details erst per Klick und löscht ihn wieder', async () => {
    const user = userEvent.setup();
    render(<EditorialStudio />);

    await user.click(
      screen.getByRole('button', { name: /Pflegebereich öffnen/i })
    );
    await user.click(
      screen.getByRole('button', { name: /Neuer Eintrag \(Rezepte\)/i })
    );

    await user.type(screen.getByLabelText(/Titel \*/i), 'Angebotsprüfung');
    await user.type(
      screen.getByLabelText(/Kurzbeschreibung/i),
      'Prüft Angebote gegen interne Vorgaben'
    );
    await user.type(
      screen.getByLabelText(/Details \/ Prompt/i),
      'Nutze nur freigegebene Preislisten.'
    );

    await user.click(screen.getByRole('button', { name: /^Speichern$/i }));

    expect(screen.getByText('Angebotsprüfung')).toBeInTheDocument();
    // Details sind standardmäßig eingeklappt (Progressive Disclosure)
    expect(screen.queryByText('Nutze nur freigegebene Preislisten.')).toBeNull();

    await user.click(screen.getAllByRole('button', { name: /^Details$/i })[0]);
    expect(
      screen.getByText('Nutze nur freigegebene Preislisten.')
    ).toBeInTheDocument();

    expect(window.localStorage.getItem(EDITORIAL_STORAGE_KEY)).toContain(
      'Angebotsprüfung'
    );

    await user.click(
      screen.getByRole('button', { name: 'Angebotsprüfung löschen' })
    );
    expect(screen.queryByText('Angebotsprüfung')).toBeNull();
  });
});
