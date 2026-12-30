import { Link } from 'react-router';

import { usePreferences, useText } from '../preferences/preferences';

export function ConsentBanner() {
  const { consent, setConsent } = usePreferences();
  const text = useText();

  if (consent !== 'unset') return null;
  const deny = () => setConsent('denied');
  return (
    <section className="consent" aria-labelledby="consent-title" data-no-swipe>
      <h2 id="consent-title">
        {text({ it: 'Posso usare i cookie?', en: 'May I use cookies?' })}
      </h2>
      <p>
        {text({
          it: 'Con Microsoft Clarity vedo come viene usato il sito: click, scroll e percorso tra le pagine. Parte solo se accetti; se rifiuti o chiudi, il sito funziona allo stesso modo. ',
          en: 'Microsoft Clarity shows me how the site is used: clicks, scrolling and the path between pages. It starts only if you accept; if you decline or close this, the site works just the same. ',
        })}
        <Link to="/privacy">
          {text({ it: 'Privacy e cookie', en: 'Privacy and cookies' })}
        </Link>
      </p>
      {/* Same look for both: neither choice is pushed. */}
      <div className="btn-row">
        <button className="btn" type="button" onClick={deny}>
          {text({ it: 'rifiuta', en: 'decline' })}
        </button>
        <button
          className="btn"
          type="button"
          onClick={() => setConsent('granted')}
        >
          {text({ it: 'accetta', en: 'accept' })}
        </button>
      </div>
      <button
        className="close"
        type="button"
        onClick={deny}
        aria-label={text({
          it: 'Chiudi senza accettare',
          en: 'Close without accepting',
        })}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </section>
  );
}
