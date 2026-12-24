import { describe, expect, it } from 'vitest';

import { CV } from '../content/cv';
import { formatPeriod, pdfEmployments } from './cv';

describe('formatPeriod', () => {
  it('formats a closed period in the given language', () => {
    const period = { from: '2022-01', to: '2023-08' } as const;
    expect(formatPeriod(period, 'it')).toBe('gen 2022 – ago 2023');
    expect(formatPeriod(period, 'en')).toBe('Jan 2022 – Aug 2023');
  });

  it('marks a current role', () => {
    expect(formatPeriod({ from: '2024-02' }, 'en')).toBe('Feb 2024 – present');
  });

  it('collapses a single month', () => {
    const period = { from: '2015-06', to: '2015-06' } as const;
    expect(formatPeriod(period, 'it')).toBe('giu 2015');
  });
});

describe('CV content', () => {
  it('keeps site-only employments out of the PDF', () => {
    const companies = pdfEmployments(CV).map((e) => e.company.it);
    expect(companies).toEqual([
      'AgileLab',
      'BHBlasted',
      'Kineton srl',
      'Bit4id srl',
      'Bitaly sas',
    ]);
  });

  it('lists the roles of each company from the most recent', () => {
    for (const { roles } of CV.employments) {
      const starts = roles.map((role) => role.from);
      expect(starts).toEqual([...starts].sort().reverse());
    }
  });
});
