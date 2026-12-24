import type { Lang, Localized } from './localized';

/** yyyy-mm */
export type YearMonth = `${number}-${number}`;

export interface Role {
  title: Localized;
  from: YearMonth;
  /** Missing while the role is current. */
  to?: YearMonth;
  description: Localized;
  tech: readonly string[];
}

export interface Employment {
  company: Localized;
  location: Localized;
  /** Most recent first. */
  roles: readonly Role[];
  /** Shown in the site timeline but left out of the exported PDF. */
  siteOnly?: boolean;
}

export interface Education {
  title: Localized;
  institution: string;
  location: Localized;
  date: YearMonth;
  detail?: Localized;
}

export interface SkillGroup {
  label: Localized;
  items: Localized;
}

export interface CvLink {
  label: string;
  url: string;
}

export interface Cv {
  name: string;
  headline: string;
  /** One entry per paragraph. */
  profile: readonly Localized[];
  links: readonly CvLink[];
  skills: readonly SkillGroup[];
  employments: readonly Employment[];
  education: readonly Education[];
  hobbies: Localized;
}

const LOCALES: Record<Lang, string> = { it: 'it-IT', en: 'en-GB' };
const PRESENT: Localized = { it: 'presente', en: 'present' };

export function formatMonth(value: YearMonth, lang: Lang): string {
  const [year, month] = value.split('-').map(Number) as [number, number];
  return new Intl.DateTimeFormat(LOCALES[lang], {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(Date.UTC(year, month - 1));
}

export function formatPeriod(
  { from, to }: Pick<Role, 'from' | 'to'>,
  lang: Lang,
): string {
  const start = formatMonth(from, lang);
  if (from === to) return start;
  return `${start} – ${to ? formatMonth(to, lang) : PRESENT[lang]}`;
}

export const pdfEmployments = (cv: Cv): Employment[] =>
  cv.employments.filter((e) => !e.siteOnly);
