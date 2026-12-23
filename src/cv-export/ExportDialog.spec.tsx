import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { PreferencesProvider } from '../preferences/preferences';
import { ExportDialog } from './ExportDialog';

const setup = () => {
  const onExport = vi.fn().mockResolvedValue(undefined);
  const onClose = vi.fn();
  render(
    <PreferencesProvider>
      <ExportDialog open onClose={onClose} onExport={onExport} />
    </PreferencesProvider>,
  );
  const submit = () =>
    userEvent.click(screen.getByRole('button', { name: 'scarica' }));
  return { onExport, onClose, submit };
};

beforeEach(() => localStorage.setItem('arnaldo.link:lang', '"it"'));

describe('ExportDialog', () => {
  it('exports in the site language without contacts by default', async () => {
    const { onExport, onClose, submit } = setup();
    await submit();
    expect(onExport).toHaveBeenCalledWith(['it'], {});
    expect(onClose).toHaveBeenCalled();
  });

  it('exports both languages with the typed contacts', async () => {
    const { onExport, submit } = setup();
    await userEvent.click(screen.getByLabelText('Inglese'));
    await userEvent.type(screen.getByLabelText('Email'), 'me@example.com');
    await userEvent.type(screen.getByLabelText('Telefono'), '+39 081 1234567');
    await submit();
    expect(onExport).toHaveBeenCalledWith(['it', 'en'], {
      email: 'me@example.com',
      phone: '+39 081 1234567',
    });
  });

  it('stops on an invalid contact', async () => {
    const { onExport, submit } = setup();
    await userEvent.type(screen.getByLabelText('Email'), 'me@');
    await submit();
    expect(onExport).not.toHaveBeenCalled();
    expect(screen.getByText(/Controlla l’indirizzo/)).toBeTruthy();
  });

  it('needs at least one language', async () => {
    setup();
    await userEvent.click(screen.getByLabelText('Italiano'));
    expect(
      screen.getByRole<HTMLButtonElement>('button', { name: 'scarica' })
        .disabled,
    ).toBe(true);
  });
});
