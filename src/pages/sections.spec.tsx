import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';

import { App } from '../app/App';

const TITLE = 'La fretboard è un sistema operativo';

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

beforeEach(() => localStorage.setItem('arnaldo.link:lang', '"it"'));

describe('a post tagged blog and personal', () => {
  it.each(['/blog', '/personale'])('is listed in %s', (path) => {
    open(path);
    expect(screen.getByRole('heading', { name: TITLE })).toBeTruthy();
  });

  it('shares the grid with the projects', () => {
    open('/personale');
    const post = screen.getByRole('heading', { name: TITLE });
    const project = screen.getByRole('heading', { name: 'arnaldo.link' });
    expect(post.closest('.article-grid')).toBe(
      project.closest('.article-grid'),
    );
  });

  it('is not listed in the professional section', () => {
    open('/professionale');
    expect(screen.queryByRole('heading', { name: TITLE })).toBeNull();
  });
});

describe('the picture of the personal section', () => {
  it('opens its museum label with a click, and Escape closes it', async () => {
    open('/personale');
    const plate = screen.getByRole('button', { name: /La grande onda/ });
    const label = document.querySelector('.museum-piece figcaption')!;
    expect(label.hasAttribute('hidden')).toBe(true);

    await userEvent.click(plate);
    expect(label.hasAttribute('hidden')).toBe(false);
    expect(label.textContent).toContain('Katsushika Hokusai (1760–1849)');

    await userEvent.keyboard('{Escape}');
    expect(label.hasAttribute('hidden')).toBe(true);

    await userEvent.click(plate);
    await userEvent.click(screen.getByRole('heading', { level: 1 }));
    expect(label.hasAttribute('hidden')).toBe(true);
  });
});

describe('the pictures without a known artist', () => {
  it.each([
    ['/', /Ritratto di Arnaldo/, 'Ritratto low-poly, studio'],
    ['/blog', /Il tempo si scioglie/, 'AI agents'],
    ['/professionale', /La scrivania sotto le stelle/, 'versione precedente'],
  ])('on %s open their label too', async (path, title, fact) => {
    open(path);
    await userEvent.click(screen.getByRole('button', { name: title }));
    const label = document.querySelector('.museum-piece figcaption')!;
    expect(label.hasAttribute('hidden')).toBe(false);
    expect(label.textContent).toContain(fact);
    expect(label.querySelector('.artist')).toBeNull();
  });
});
