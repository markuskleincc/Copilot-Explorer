import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { LabView } from '../components/LabView';
import { LanguageProvider } from '../i18n/LanguageContext';
import { PRACTICE_TEST_STORAGE_KEY } from '../logic/practiceTestStore';
import { PRACTICE_RECIPES } from '../data/recipes';

function renderRecipeLab() {
  return render(
    <LanguageProvider>
      <LabView initialRecipeId="recipe-meeting-90s" />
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

describe('Praxistest im Praxislabor', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'localStorage', {
      value: createMemoryStorage(),
      configurable: true,
    });
  });

  it('zeigt den Prompt erst nach einer erlaubten Datenklasse', async () => {
    const user = userEvent.setup();
    renderRecipeLab();

    expect(screen.queryByText(/Werte dieses Meetingtranskript aus/)).toBeNull();
    expect(screen.getByText('Prompt gesperrt')).toBeInTheDocument();

    await user.click(
      screen.getByRole('radio', {
        name: /Vertraulich, personenbezogen oder geheim/i,
      })
    );
    expect(screen.getByRole('alert')).toHaveTextContent(/Prompt gesperrt/);
    expect(screen.queryByText(/Werte dieses Meetingtranskript aus/)).toBeNull();
    expect(
      screen.queryByRole('button', { name: /Prompt kopieren/i })
    ).toBeNull();

    await user.click(
      screen.getByRole('radio', { name: /Test- \/ Beispieldaten/i })
    );
    expect(
      screen.getByText(/Werte dieses Meetingtranskript aus/)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Prompt kopieren/i })
    ).toBeInTheDocument();
    expect(screen.getByText('Praxistest belegen')).toBeInTheDocument();
  });

  it('protokolliert einen belegten Praxistest lokal ohne Prompt-Inhalt', async () => {
    const user = userEvent.setup();
    renderRecipeLab();

    await user.click(
      screen.getByRole('radio', { name: /Test- \/ Beispieldaten/i })
    );
    await user.type(screen.getByLabelText(/Zeit vorher/i), '30');
    await user.type(screen.getByLabelText(/Zeit danach/i), '10');
    await user.click(screen.getByLabelText('Erfolgskriterium erfüllt'));
    await user.click(screen.getByLabelText('Prüfschritt durchgeführt'));
    await user.click(screen.getByLabelText('Folgeaktion ausgeführt'));

    expect(
      screen.getByText('Gemessen: 20 Min. schneller als vorher')
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: /Praxistest protokollieren/i })
    );

    expect(screen.getByText('Protokoll: Belegt')).toBeInTheDocument();
    expect(screen.getByText('Praxistest: Belegt')).toBeInTheDocument();
    expect(
      screen.getByText(
        new RegExp(
          `Belegte Praxistests in diesem Browser: 1 von ${PRACTICE_RECIPES.length}`
        )
      )
    ).toBeInTheDocument();

    const raw = window.localStorage.getItem(PRACTICE_TEST_STORAGE_KEY);
    expect(raw).not.toBeNull();
    const stored = JSON.parse(raw ?? '{}');
    expect(stored['recipe-meeting-90s']).toMatchObject({
      status: 'proven',
      dataClass: 'test',
      beforeMinutes: 30,
      afterMinutes: 10,
      criterionMet: true,
      verificationDone: true,
      followUpDone: true,
    });
    expect(raw).not.toContain('Werte dieses Meetingtranskript');
  });

  it('meldet einen unvollständigen Test als nachzubessern und behält das Protokoll nach erneutem Öffnen', async () => {
    const user = userEvent.setup();
    const view = renderRecipeLab();

    await user.click(
      screen.getByRole('radio', { name: /Test- \/ Beispieldaten/i })
    );
    await user.click(screen.getByLabelText('Erfolgskriterium erfüllt'));
    await user.click(screen.getByLabelText('Prüfschritt durchgeführt'));
    await user.click(
      screen.getByRole('button', { name: /Praxistest protokollieren/i })
    );

    expect(screen.getByText('Protokoll: Nachbessern')).toBeInTheDocument();
    expect(
      screen.getByText(
        new RegExp(
          `Belegte Praxistests in diesem Browser: 0 von ${PRACTICE_RECIPES.length}`
        )
      )
    ).toBeInTheDocument();

    view.unmount();
    renderRecipeLab();

    expect(screen.getByText('Praxistest: Nachbessern')).toBeInTheDocument();
    expect(screen.queryByText(/Werte dieses Meetingtranskript aus/)).toBeNull();
  });
});
