import type { ReactNode } from 'react';

import type { SectionId } from '../domain/sections';

export const SECTION_ICONS: Record<SectionId, ReactNode> = {
  home: <path d="M3 9l7-6 7 6v8a1 1 0 0 1-1 1h-4v-5H8v5H4a1 1 0 0 1-1-1z" />,
  personale: (
    <path d="M10 17s-6-4-6-9a4 4 0 0 1 6-3 4 4 0 0 1 6 3c0 5-6 9-6 9z" />
  ),
  professionale: (
    <>
      <rect x="3" y="6" width="14" height="11" rx="1" />
      <path d="M7 6V3h6v3" />
    </>
  ),
  cv: (
    <>
      <path d="M5 2h7l4 4v12H5z" />
      <path d="M12 2v4h4M8 10h5M8 13h5" />
    </>
  ),
  blog: (
    <>
      <path d="M4 4h12v12H4z" />
      <path d="M4 9h12M4 13h8" />
    </>
  ),
  about: (
    <>
      <circle cx="10" cy="7" r="3" />
      <path d="M4 17c.8-3 3-4.5 6-4.5s5.2 1.5 6 4.5" />
    </>
  ),
};
