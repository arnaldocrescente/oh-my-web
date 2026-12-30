import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { LANGS, type Lang, type Localized } from '../domain/localized';
import { KEY_SCHEMES, type KeyScheme } from '../navigation/key-intent';

export const THEMES = ['light', 'dark', 'read'] as const;
export type Theme = (typeof THEMES)[number];

export const CONSENTS = ['unset', 'granted', 'denied'] as const;
export type Consent = (typeof CONSENTS)[number];

interface Preferences {
  theme: Theme;
  lang: Lang;
  keys: KeyScheme;
  /** The visitor's answer on analytics cookies. */
  consent: Consent;
  setTheme: (theme: Theme) => void;
  setLang: (lang: Lang) => void;
  setKeys: (keys: KeyScheme) => void;
  setConsent: (consent: Consent) => void;
}

const PreferencesContext = createContext<Preferences | null>(null);

function useStored<T extends string>(
  name: string,
  allowed: readonly T[],
  fallback: () => T,
): [T, (value: T) => void] {
  const key = `arnaldo.link:${name}`;
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key) ?? 'null');
      return allowed.includes(stored) ? stored : fallback();
    } catch {
      return fallback();
    }
  });
  const store = useCallback(
    (next: T) => {
      setValue(next);
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Storage can be blocked: the choice still lasts for this visit.
      }
    },
    [key],
  );
  return [value, store];
}

const browserLang = (): Lang =>
  navigator.language.toLowerCase().startsWith('it') ? 'it' : 'en';

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useStored('theme', THEMES, () => 'read');
  const [lang, setLang] = useStored('lang', LANGS, browserLang);
  const [keys, setKeys] = useStored('keys', KEY_SCHEMES, () => 'arrows');
  const [consent, setConsent] = useStored('consent', CONSENTS, () => 'unset');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({
      theme,
      lang,
      keys,
      consent,
      setTheme,
      setLang,
      setKeys,
      setConsent,
    }),
    [theme, lang, keys, consent, setTheme, setLang, setKeys, setConsent],
  );
  return <PreferencesContext value={value}>{children}</PreferencesContext>;
}

export function usePreferences(): Preferences {
  const value = useContext(PreferencesContext);
  if (!value) throw new Error('PreferencesProvider is missing');
  return value;
}

/** Returns a picker that reads localized text in the current language. */
export function useText(): (text: Localized) => string {
  const { lang } = usePreferences();
  return useCallback((text) => text[lang], [lang]);
}
