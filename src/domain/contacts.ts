export interface Contacts {
  email?: string;
  phone?: string;
}

export type ContactField = keyof Contacts;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s().-]+$/;
const MIN_PHONE_DIGITS = 6;

const isPhone = (value: string) =>
  PHONE.test(value) && value.replace(/\D/g, '').length >= MIN_PHONE_DIGITS;

export type ParsedContacts =
  { ok: true; contacts: Contacts } | { ok: false; invalid: ContactField[] };

/** Both fields are optional: blank means "leave it out of the CV". */
export function parseContacts(
  raw: Record<ContactField, string>,
): ParsedContacts {
  const email = raw.email.trim();
  const phone = raw.phone.trim();
  const invalid: ContactField[] = [];
  if (email && !EMAIL.test(email)) invalid.push('email');
  if (phone && !isPhone(phone)) invalid.push('phone');
  if (invalid.length) return { ok: false, invalid };
  return {
    ok: true,
    contacts: { ...(email && { email }), ...(phone && { phone }) },
  };
}
