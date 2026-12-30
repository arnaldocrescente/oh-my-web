import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';

import { App } from '../app/App';

const open = (id: string) =>
  render(
    <MemoryRouter initialEntries={[`/libri/${id}`]}>
      <App />
    </MemoryRouter>,
  );

beforeEach(() => localStorage.setItem('arnaldo.link:lang', '"it"'));

describe('BookPage', () => {
  it('counts the pages of a paper book', () => {
    open('autostop');
    expect(screen.getByText(/174 pagine/)).toBeTruthy();
  });

  it('counts no pages for an audiobook', () => {
    open('hp1');
    expect(screen.getByText('audiolibro')).toBeTruthy();
    expect(within(screen.getByRole('main')).queryByText(/pagine/)).toBeNull();
  });
});
