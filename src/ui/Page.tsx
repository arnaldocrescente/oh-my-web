import { useEffect, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router';

import { KEY_CAPS } from '../navigation/key-intent';
import { neighboursOf, type Stop } from '../navigation/neighbours';
import { usePreferences, useText } from '../preferences/preferences';

interface Props {
  /** Plain-text title for the browser tab. */
  name: string;
  crumbs: readonly string[];
  title: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
}

export function Page({ name, crumbs, title, subtitle, children }: Props) {
  useEffect(() => {
    document.title = `${name} · arnaldo.link`;
  }, [name]);

  return (
    <>
      <div className="breadcrumb">
        arnaldo.link
        {crumbs.map((crumb) => (
          <span key={crumb}>
            <em>—</em>
            {crumb}
          </span>
        ))}
      </div>
      <h1 className="page-title">{title}</h1>
      {subtitle && <p className="page-sub">{subtitle}</p>}
      {children}
      <PageFoot />
    </>
  );
}

function PageFoot() {
  const { keys } = usePreferences();
  const text = useText();
  const { previous, next, parent } = neighboursOf(useLocation().pathname);
  const caps = KEY_CAPS[keys];

  const link = (stop: Stop, cap: string, className: string) => (
    <Link to={stop.path} className={className}>
      <kbd>{cap}</kbd>
      <span>{text(stop.label)}</span>
    </Link>
  );
  return (
    <footer className="page-foot">
      {previous && link(previous, caps.left, 'previous')}
      {parent && link(parent, 'Esc', 'parent')}
      {next && link(next, caps.right, 'next')}
      <p className="page-legal">
        <Link to="/privacy">
          {text({ it: 'privacy e cookie', en: 'privacy and cookies' })}
        </Link>
        <Link to="/privacy#cookie">
          {text({ it: 'preferenze cookie', en: 'cookie preferences' })}
        </Link>
      </p>
    </footer>
  );
}
