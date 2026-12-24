import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';

import { CODE_LANGUAGES, type ArticleBlock } from '../domain/article';
import { same } from '../domain/localized';
import { PreferencesProvider } from '../preferences/preferences';
import { ArticleBody } from './ArticleBody';
import { highlight } from './highlight';

beforeEach(() => localStorage.setItem('arnaldo.link:lang', '"it"'));

const show = (...blocks: ArticleBlock[]) =>
  render(
    <PreferencesProvider>
      <MemoryRouter>
        <ArticleBody blocks={blocks} />
      </MemoryRouter>
    </PreferencesProvider>,
  ).container;

describe('prose', () => {
  it('marks emphasis, code and links', () => {
    const page = show({
      text: same('Un *vero* `a * b * c` e [qui](https://a.it/x_(y)).'),
    });
    expect(page.querySelector('em')?.textContent).toBe('vero');
    expect(page.querySelector('code')?.textContent).toBe('a * b * c');
    expect(screen.getByRole('link').getAttribute('href')).toBe(
      'https://a.it/x_(y)',
    );
    expect(page.textContent).toBe('Un vero a * b * c e qui.');
  });

  it('leaves links with other protocols as text', () => {
    show({ text: same('[no](javascript:alert)') });
    expect(screen.queryByRole('link')).toBeNull();
  });
});

describe('a list', () => {
  it('is numbered on request', () => {
    const items = [same('uno'), same('due')];
    expect(show({ items }).querySelectorAll('ul > li')).toHaveLength(2);
    expect(
      show({ items, ordered: true }).querySelectorAll('ol > li'),
    ).toHaveLength(2);
  });
});

describe('a code sample', () => {
  const code = 'if (a * b * c) {\n  return "<b>";\n}';

  it('keeps the text as it is, then colors it', async () => {
    const page = show({ code, language: 'typescript' });
    const shown = () => page.querySelector('pre')?.textContent;
    expect(shown()).toBe(code);
    await screen.findByText('return');
    expect(page.querySelector('.hljs-keyword')).toBeTruthy();
    expect(shown()).toBe(code);
  });

  it('scrolls with the keys only when a line is too long', () => {
    show({ code, language: 'typescript' });
    const box = screen.getByRole('group', { name: 'Codice typescript' });
    const press = () => fireEvent.keyDown(box, { code: 'ArrowRight' });
    // fireEvent returns false when the default was prevented.
    expect(press()).toBe(true);

    let scrolled = 0;
    Object.defineProperty(box, 'scrollWidth', { value: 500 });
    box.scrollBy = ((to: ScrollToOptions) => {
      scrolled += to.left!;
    }) as typeof box.scrollBy;
    expect(press()).toBe(false);
    expect(scrolled).toBeGreaterThan(0);
  });

  it('has a grammar for every language', () => {
    for (const language of CODE_LANGUAGES) {
      expect(highlight('a < b', language), language).toContain('&lt;');
    }
  });
});
