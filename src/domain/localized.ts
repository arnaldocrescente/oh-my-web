export const LANGS = ['it', 'en'] as const;
export type Lang = (typeof LANGS)[number];

export type Localized = Readonly<Record<Lang, string>>;

/** For names and terms that read the same in every language. */
export const same = (text: string): Localized => ({ it: text, en: text });
