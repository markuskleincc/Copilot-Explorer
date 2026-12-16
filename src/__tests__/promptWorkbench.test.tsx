import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { PromptWorkbench } from '../components/PromptWorkbench';
import { WORKBENCH_PRESETS } from '../data/promptBuilder';
import { LanguageProvider } from '../i18n/LanguageContext';

function renderWorkbench() {
  return render(
    <LanguageProvider>
      <PromptWorkbench />
    </LanguageProvider>
  );
}

describe('PromptWorkbench Schnellstart-Vorlagen', () => {
  it('zeigt alle Vorlagen an', () => {
    renderWorkbench();

    for (const preset of WORKBENCH_PRESETS) {
      expect(
        screen.getByRole('button', { name: preset.label })
      ).toBeInTheDocument();
    }
  });

  it('übernimmt ein neues Marketing-Preset in den Prompt', async () => {
    const user = userEvent.setup();
    renderWorkbench();

    await user.click(
      screen.getByRole('button', { name: 'Marketing: Kampagne auf 3 Kanäle' })
    );

    const preview = document.querySelector('pre');
    expect(preview?.textContent).toContain(
      'Produktankündigung für Intranet, LinkedIn und Newsletter'
    );
    expect(preview?.textContent).toContain(
      'Erstelle drei Varianten für unterschiedliche Kanäle'
    );
    expect(preview?.textContent).toContain(
      'Befolge die bereitgestellten Marken-'
    );
  });

  it('startet mit einer übergebenen Vorlage', () => {
    render(
      <LanguageProvider>
        <PromptWorkbench initialPresetId="preset-campaign" />
      </LanguageProvider>
    );

    const preview = document.querySelector('pre');
    expect(preview?.textContent).toContain(
      'Produktankündigung für Intranet, LinkedIn und Newsletter'
    );
  });
});
