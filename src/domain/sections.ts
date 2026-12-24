import { same, type Localized } from './localized';

export type SectionId =
  'home' | 'personale' | 'professionale' | 'cv' | 'blog' | 'about';

export interface Section {
  id: SectionId;
  path: string;
  label: Localized;
}

/** The order here is the order of the menu and of keyboard/swipe navigation. */
export const SECTIONS: readonly Section[] = [
  { id: 'home', path: '/', label: same('home') },
  {
    id: 'personale',
    path: '/personale',
    label: { it: 'personale', en: 'personal' },
  },
  {
    id: 'professionale',
    path: '/professionale',
    label: { it: 'professionale', en: 'professional' },
  },
  { id: 'cv', path: '/cv', label: same('cv') },
  { id: 'blog', path: '/blog', label: same('blog') },
  { id: 'about', path: '/about', label: same('about') },
];
