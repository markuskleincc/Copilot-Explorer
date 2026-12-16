import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ContentGovernanceSection } from '../components/ContentGovernanceSection';
import { CONTENT_GOVERNANCE } from '../data/contentGovernance';

describe('ContentGovernanceSection', () => {
  it('zeigt Kennzahlen und filtert nach Inhaltsart', async () => {
    const user = userEvent.setup();
    render(<ContentGovernanceSection />);

    expect(
      screen.getByRole('heading', { name: 'Owner, Version, Prüfung & Quellen' })
    ).toBeInTheDocument();
    expect(screen.getByText('Inhalte insgesamt')).toBeInTheDocument();
    expect(screen.getAllByText(String(CONTENT_GOVERNANCE.length)).length).toBeGreaterThan(0);
    expect(
      screen.getByRole('button', { name: /Rollenpfade \(\d+\)/ })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Rollenpfade \(\d+\)/ }));
    expect(
      screen.getByText('Routine sicher und schnell')
    ).toBeInTheDocument();
  });
});
