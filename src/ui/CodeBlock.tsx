import { useEffect, useState, type KeyboardEvent } from 'react';

import type { CodeSample } from '../domain/article';
import { stepOf } from '../navigation/key-intent';
import { usePreferences, useText } from '../preferences/preferences';
import { prose } from './prose';

const SCROLL_STEP = 80; // px

export function CodeBlock({ sample }: { sample: CodeSample }) {
  const { code, language, caption } = sample;
  const text = useText();
  const { keys } = usePreferences();
  const html = useHighlighted(sample);

  /** Long lines scroll with the keys that otherwise change page. */
  const onKeyDown = (event: KeyboardEvent<HTMLPreElement>) => {
    const box = event.currentTarget;
    const by = stepOf(event.nativeEvent, keys);
    if (!by || box.scrollWidth <= box.clientWidth) return;
    event.preventDefault();
    box.scrollBy({ left: by * SCROLL_STEP });
  };

  return (
    <figure className="code-block" data-no-swipe>
      <span className="code-language">{language}</span>
      <pre
        tabIndex={0}
        role="group"
        aria-label={`${text({ it: 'Codice', en: 'Code' })} ${language}`}
        onKeyDown={onKeyDown}
      >
        {html === null ? (
          <code>{code}</code>
        ) : (
          <code dangerouslySetInnerHTML={{ __html: html }} />
        )}
      </pre>
      {caption && <figcaption>{prose(text(caption))}</figcaption>}
    </figure>
  );
}

/** Null until the highlighter is there: the code reads fine without it. */
function useHighlighted({ code, language }: CodeSample) {
  const [html, setHtml] = useState<string | null>(null);
  useEffect(() => {
    let current = true;
    import('./highlight').then(
      ({ highlight }) => current && setHtml(highlight(code, language)),
      () => undefined, // Offline, for instance.
    );
    return () => {
      current = false;
    };
  }, [code, language]);
  return html;
}
