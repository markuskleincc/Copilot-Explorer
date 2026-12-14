import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { LibraryView } from '../components/LibraryView';
import { LanguageProvider } from '../i18n/LanguageContext';

function renderLibrary() {
  return render(
    <LanguageProvider>
      <LibraryView />
    </LanguageProvider>
  );
}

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

describe('LibraryView Redaktionsmodus', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'localStorage', {
      value: createMemoryStorage(),
      configurable: true,
    });
  });

  it('ermöglicht das Anlegen, Bearbeiten und Löschen eines Wissensmoduls', async () => {
    const user = userEvent.setup();
    renderLibrary();

    await user.click(screen.getByRole('button', { name: 'Bibliothek pflegen' }));
    expect(
      screen.getByRole('region', { name: 'Redaktions-Werkzeugleiste' })
    ).toBeInTheDocument();

    // Neues Modul anlegen
    await user.click(screen.getByRole('button', { name: 'Neues Modul' }));
    await user.type(screen.getByLabelText('Titel *'), 'Mein Demo-Modul');
    await user.type(screen.getByLabelText('Lernziel *'), 'Lernziel Demo');
    await user.type(
      screen.getByLabelText('Einfach erklärt *'),
      'Eine kurze Demo-Erklärung.'
    );
    await user.click(screen.getByRole('button', { name: 'Modul speichern' }));

    await waitFor(() => {
      expect(screen.getByText('Mein Demo-Modul')).toBeInTheDocument();
    });

    // Bestehendes Modul bearbeiten
    const editButtons = screen.getAllByRole('button', { name: 'Bearbeiten' });
    await user.click(editButtons[editButtons.length - 1]);
    const titleInput = screen.getByLabelText('Titel *');
    await user.clear(titleInput);
    await user.type(titleInput, 'Mein Demo-Modul (bearbeitet)');
    await user.click(screen.getByRole('button', { name: 'Modul speichern' }));

    await waitFor(() => {
      expect(
        screen.getByText('Mein Demo-Modul (bearbeitet)')
      ).toBeInTheDocument();
    });

    // Modul löschen
    const deleteButtons = screen.getAllByRole('button', { name: 'Löschen' });
    await user.click(deleteButtons[deleteButtons.length - 1]);
    await user.click(
      screen.getByRole('button', { name: 'Endgültig löschen' })
    );

    await waitFor(() => {
      expect(
        screen.queryByText('Mein Demo-Modul (bearbeitet)')
      ).not.toBeInTheDocument();
    });
  });
});
