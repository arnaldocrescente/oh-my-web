import { render, screen } from '@testing-library/react';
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
  it('comes with its museum label', () => {
    open('/personale');
    const picture = screen.getByRole('img', { name: /Hokusai in pixel art/ });
    const label = picture.closest('figure')!.querySelector('figcaption')!;
    expect(label.textContent).toContain('Katsushika Hokusai (1760–1849)');
    expect(label.textContent).toContain('Metropolitan Museum');
  });
});
