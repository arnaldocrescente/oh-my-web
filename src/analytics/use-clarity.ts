import { useEffect } from 'react';

import type { Consent } from '../preferences/preferences';
import { isLiveSite, startClarity, stopClarity } from './clarity';

export function useClarity(consent: Consent) {
  useEffect(() => {
    if (!isLiveSite(location.hostname)) return;
    if (consent === 'granted') startClarity();
    else stopClarity();
  }, [consent]);
}
