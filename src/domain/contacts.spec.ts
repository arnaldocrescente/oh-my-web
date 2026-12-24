import { describe, expect, it } from 'vitest';

import { parseContacts } from './contacts';

describe('parseContacts', () => {
  it('leaves blank fields out', () => {
    expect(parseContacts({ email: '', phone: '  ' })).toEqual({
      ok: true,
      contacts: {},
    });
  });

  it('keeps and trims what was typed', () => {
    expect(
      parseContacts({ email: ' me@example.com ', phone: '+39 081 123 4567' }),
    ).toEqual({
      ok: true,
      contacts: { email: 'me@example.com', phone: '+39 081 123 4567' },
    });
  });

  it('names every invalid field', () => {
    expect(parseContacts({ email: 'me@', phone: '12' })).toEqual({
      ok: false,
      invalid: ['email', 'phone'],
    });
  });
});
