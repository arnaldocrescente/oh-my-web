import { Link, useLocation } from 'react-router';

import avatar from '../assets/avatar.webp';
import { SECTIONS } from '../domain/sections';
import { neighboursOf, normalizePath } from '../navigation/neighbours';
import { usePreferences, useText } from '../preferences/preferences';
import { SECTION_ICONS } from './section-icons';
import { Segmented } from './Segmented';

export function Sidebar() {
  const { theme, lang, keys, setTheme, setLang, setKeys } = usePreferences();
  const text = useText();
  const { pathname } = useLocation();
  const active = neighboursOf(pathname).parent?.path ?? normalizePath(pathname);

  return (
    <aside className="sidebar">
      <Link className="brand" to="/" aria-label="Arnaldo, home">
        <img className="portrait" src={avatar} alt="" width="44" height="44" />
        <span>
          <span className="name">Arnaldo</span>
          <span className="dom">arnaldo.link</span>
        </span>
      </Link>

      <nav aria-label={text({ it: 'Sezioni', en: 'Sections' })}>
        <div className="navlabel">{text({ it: 'indice', en: 'index' })}</div>
        {SECTIONS.map((section, index) => (
          <Link
            key={section.id}
            to={section.path}
            className="navlink"
            title={text(section.label)}
            aria-current={section.path === active ? 'page' : undefined}
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {SECTION_ICONS[section.id]}
            </svg>
            <span className="lbl">{text(section.label)}</span>
            <span className="num">{String(index + 1).padStart(2, '0')}</span>
          </Link>
        ))}
      </nav>

      <div className="foot">
        <Segmented
          label={text({ it: 'Tema', en: 'Theme' })}
          value={theme}
          onChange={setTheme}
          options={[
            {
              value: 'light',
              label: text({ it: 'Chiaro', en: 'Light' }),
              title: text({
                it: 'Chiaro, carta bianca',
                en: 'Light, white paper',
              }),
            },
            {
              value: 'dark',
              label: text({ it: 'Scuro', en: 'Dark' }),
              title: text({
                it: 'Scuro, notte stellata',
                en: 'Dark, starry night',
              }),
            },
            {
              value: 'read',
              label: text({ it: 'Seppia', en: 'Sepia' }),
              title: text({
                it: 'Seppia, per la lettura',
                en: 'Sepia, for reading',
              }),
            },
          ]}
        />
        <Segmented
          className="keys-row"
          label={text({ it: 'Tasti', en: 'Keys' })}
          value={keys}
          onChange={setKeys}
          options={[
            {
              value: 'arrows',
              label: '← ↑ ↓ →',
              title: text({
                it: 'Naviga con le frecce direzionali',
                en: 'Navigate with the arrow keys',
              }),
            },
            {
              value: 'wasd',
              label: 'WASD',
              title: text({ it: 'Naviga con WASD', en: 'Navigate with WASD' }),
            },
          ]}
        />
        <Segmented
          label={text({ it: 'Lingua', en: 'Language' })}
          value={lang}
          onChange={setLang}
          options={[
            { value: 'it', label: 'IT', title: 'Italiano' },
            { value: 'en', label: 'EN', title: 'English' },
          ]}
        />
      </div>
    </aside>
  );
}
