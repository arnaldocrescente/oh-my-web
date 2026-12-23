import type { ReactNode } from 'react';
import { Link } from 'react-router';

/** `code`, [label](address) or *emphasis*. Code comes first: it stays as is. */
const MARKS =
  /`(?<code>[^`]+)`|\[(?<label>[^\]]+)\]\((?<href>(?:https:\/\/|\/)(?:[^\s()]|\([^\s()]*\))*)\)|\*(?<em>[^*]+)\*/g;

/** Turns the marks in a text into elements. Anything else is plain text. */
export function prose(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let end = 0;
  for (const match of text.matchAll(MARKS)) {
    nodes.push(text.slice(end, match.index));
    nodes.push(elementOf(match.groups!, match.index));
    end = match.index + match[0].length;
  }
  return [...nodes, text.slice(end)].filter((node) => node !== '');
}

function elementOf(
  { code, label, href, em }: Partial<Record<string, string>>,
  key: number,
) {
  if (code) return <code key={key}>{code}</code>;
  if (em) return <em key={key}>{prose(em)}</em>;
  if (href!.startsWith('/')) {
    return (
      <Link key={key} to={href!}>
        {prose(label!)}
      </Link>
    );
  }
  return (
    <a key={key} href={href} target="_blank" rel="noreferrer">
      {prose(label!)}
    </a>
  );
}
