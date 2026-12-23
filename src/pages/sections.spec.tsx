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

  it('is not listed in the professional section', () => {
    open('/professionale');
    expect(screen.queryByRole('heading', { name: TITLE })).toBeNull();
    expect(screen.queryByRole('heading', { name: 'Articoli' })).toBeNull();
  });
});
