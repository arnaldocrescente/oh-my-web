import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';

import { App } from './App';

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

const press = (code: string, init: KeyboardEventInit = {}) =>
  fireEvent.keyDown(document.body, { code, key: code, ...init });

const title = () => screen.getByRole('heading', { level: 1 }).textContent;

beforeEach(() => localStorage.setItem('arnaldo.link:lang', '"it"'));

describe('keyboard navigation', () => {
  it('moves between sections with the arrows', () => {
    open('/');
    press('ArrowRight');
    expect(title()).toBe('Fuori dal lavoro.');
    press('ArrowLeft');
    expect(title()).toBe('ArnaldoCrescente.');
  });

  it('switches to WASD, and then ignores the arrows', async () => {
    open('/');
    press('KeyD');
    expect(title()).toBe('ArnaldoCrescente.');

    await userEvent.click(
      screen.getByRole('button', { name: 'Naviga con WASD' }),
    );
    press('ArrowRight');
    expect(title()).toBe('ArnaldoCrescente.');
    press('KeyD');
    expect(title()).toBe('Fuori dal lavoro.');
  });

  it('goes back from a book to its section with Escape', () => {
    open('/libri/ddia');
    press('Escape');
    expect(title()).toBe('Dentro il lavoro.');
  });

  it('leaves browser shortcuts and held keys alone', () => {
    open('/');
    press('ArrowRight', { altKey: true });
    press('ArrowRight', { repeat: true });
    expect(title()).toBe('ArnaldoCrescente.');
  });

  it('does not navigate while the export form is open', async () => {
    open('/cv');
    await userEvent.click(screen.getByRole('button', { name: /esporta/ }));
    press('ArrowRight');
    fireEvent.keyDown(screen.getByLabelText('Email'), { code: 'ArrowRight' });
    expect(title()).toBe('Curriculum vitae.');
  });
});

describe('preferences', () => {
  it('translates the page and remembers the choice', async () => {
    open('/personale');
    await userEvent.click(screen.getByRole('button', { name: 'English' }));
    expect(title()).toBe('Outside work.');
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem('arnaldo.link:lang')).toBe('"en"');
  });

  it('applies the theme to the document', async () => {
    open('/');
    await userEvent.click(screen.getByRole('button', { name: /^Scuro/ }));
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});

describe('cookie consent', () => {
  const banner = () =>
    screen.queryByRole('region', { name: 'Posso usare i cookie?' });
  const stored = () => localStorage.getItem('arnaldo.link:consent');
  const click = (name: string) =>
    userEvent.click(screen.getByRole('button', { name }));

  it.each([
    ['accetta', '"granted"'],
    ['rifiuta', '"denied"'],
    ['Chiudi senza accettare', '"denied"'],
  ])('asks once: "%s" is remembered as %s', async (button, choice) => {
    const { unmount } = open('/');
    await click(button);
    expect(banner()).toBeNull();
    expect(stored()).toBe(choice);

    unmount();
    open('/');
    expect(banner()).toBeNull();
  });

  it('lets the visitor withdraw on the privacy page', async () => {
    localStorage.setItem('arnaldo.link:consent', '"granted"');
    open('/privacy');
    await click('revoca il consenso');
    expect(stored()).toBe('"denied"');
    expect(screen.getByRole('status').textContent).toMatch(/^Hai rifiutato/);
  });
});
