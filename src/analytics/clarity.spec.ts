import { afterEach, describe, expect, it, vi } from 'vitest';

import { isLiveSite, startClarity, stopClarity } from './clarity';

const tags = () => document.querySelectorAll('script[src*="clarity.ms"]');

afterEach(() => {
  delete window.clarity;
  tags().forEach((tag) => tag.remove());
});

describe('isLiveSite', () => {
  it('accepts the live domain only', () => {
    expect(isLiveSite('arnaldo.link')).toBe(true);
    expect(isLiveSite('www.arnaldo.link')).toBe(true);
    expect(isLiveSite('localhost')).toBe(false);
    expect(isLiveSite('notarnaldo.link')).toBe(false);
    expect(isLiveSite('arnaldo.link.example.com')).toBe(false);
  });
});

describe('startClarity', () => {
  it('loads the script once, with analytics allowed and ads denied', () => {
    startClarity();
    startClarity();
    expect(tags()).toHaveLength(1);
    expect(window.clarity?.q).toEqual([
      ['consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' }],
    ]);
  });
});

describe('stopClarity', () => {
  it('does nothing when Clarity never started', () => {
    const reload = vi.fn();
    stopClarity(reload);
    expect(reload).not.toHaveBeenCalled();
  });

  it('withdraws the consent, then reloads', () => {
    const reload = vi.fn();
    startClarity();
    stopClarity(reload);
    expect(window.clarity?.q?.at(-1)).toEqual([
      'consentv2',
      { ad_Storage: 'denied', analytics_Storage: 'denied' },
    ]);
    expect(reload).toHaveBeenCalledOnce();
  });
});
