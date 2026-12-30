import { CV } from '../content/cv';
import type { Localized } from '../domain/localized';
import { usePreferences, useText } from '../preferences/preferences';
import { Page } from '../ui/Page';

const CLARITY_COOKIES: readonly { name: string; use: Localized }[] = [
  {
    name: '_clck',
    use: {
      it: 'di questo sito: riconosce lo stesso browser tra una visita e l’altra',
      en: 'set by this site: recognises the same browser between visits',
    },
  },
  {
    name: '_clsk',
    use: {
      it: 'di questo sito: unisce le pagine viste in un’unica sessione',
      en: 'set by this site: joins the pages you view into one session',
    },
  },
  {
    name: 'CLID, MUID, MR, SM, ANONCHK',
    use: {
      it: 'di Microsoft: identificano il browser sui siti che usano Clarity e sui domini Microsoft',
      en: 'set by Microsoft: identify the browser on sites that use Clarity and on Microsoft domains',
    },
  },
];

export function PrivacyPage() {
  const text = useText();
  const { consent, setConsent } = usePreferences();
  const linkedIn = CV.links.find((link) => link.url.includes('linkedin.com'));

  return (
    <Page
      name="privacy"
      crumbs={['privacy']}
      title={
        <>
          Privacy {text({ it: 'e', en: 'and' })}{' '}
          <em>{text({ it: 'cookie.', en: 'cookies.' })}</em>
        </>
      }
      subtitle={text({
        it: 'Quali dati passano da qui, e chi li vede.',
        en: 'Which data passes through here, and who sees it.',
      })}
    >
      <p className="lead">
        {text({
          it: 'Il titolare del trattamento è Arnaldo Crescente. Il sito non ha pubblicità né account. Le statistiche partono solo se le accetti.',
          en: 'The data controller is Arnaldo Crescente. The site has no advertising and no accounts. Analytics start only if you accept them.',
        })}
      </p>

      <h2 id="cookie">{text({ it: 'La tua scelta', en: 'Your choice' })}</h2>
      <p role="status">
        {consent === 'granted'
          ? text({
              it: 'Hai accettato i cookie di Microsoft Clarity.',
              en: 'You accepted the Microsoft Clarity cookies.',
            })
          : consent === 'denied'
            ? text({
                it: 'Hai rifiutato: Microsoft Clarity non viene caricato.',
                en: 'You declined: Microsoft Clarity is not loaded.',
              })
            : text({
                it: 'Non hai ancora scelto: Microsoft Clarity non viene caricato.',
                en: 'You have not chosen yet: Microsoft Clarity is not loaded.',
              })}
      </p>
      <div className="btn-row">
        {consent !== 'denied' && (
          <button
            className="btn"
            type="button"
            onClick={() => setConsent('denied')}
          >
            {consent === 'granted'
              ? text({ it: 'revoca il consenso', en: 'withdraw consent' })
              : text({ it: 'rifiuta i cookie', en: 'decline cookies' })}
          </button>
        )}
        {consent !== 'granted' && (
          <button
            className="btn"
            type="button"
            onClick={() => setConsent('granted')}
          >
            {text({ it: 'accetta i cookie', en: 'accept cookies' })}
          </button>
        )}
      </div>

      <h2>Microsoft Clarity</h2>
      <p>
        {text({
          it: 'Serve a capire come viene usato il sito e a migliorarlo. Registra pagine viste, click, scroll e movimenti del mouse, insieme a dati tecnici come browser, dispositivo e Paese, e li mostra come heatmap e session replay. Quello che scrivi nei campi, come email e telefono nell’export del CV, è mascherato nel browser e non viene inviato.',
          en: 'It helps me understand how the site is used and improve it. It records pages viewed, clicks, scrolling and mouse movements, together with technical data such as browser, device and country, and shows them as heatmaps and session replays. What you type in fields, such as the email and phone in the CV export, is masked in the browser and never sent.',
        })}
      </p>
      <p>
        {text({
          it: 'La base giuridica è il tuo consenso. I dati vanno a Microsoft, che li tratta anche come titolare autonomo e può trasferirli negli Stati Uniti con le clausole contrattuali standard. Le registrazioni restano 30 giorni; i dati delle heatmap e le sessioni etichettate 9 mesi. A Microsoft segnalo di non usare i dati per la pubblicità. ',
          en: 'The legal basis is your consent. The data goes to Microsoft, which also processes it as an independent controller and may transfer it to the United States under standard contractual clauses. Recordings are kept for 30 days; heatmap data and labelled sessions for 9 months. I signal to Microsoft not to use the data for advertising. ',
        })}
        <a href="https://www.microsoft.com/privacy/privacystatement">
          {text({
            it: 'Informativa di Microsoft',
            en: 'Microsoft Privacy Statement',
          })}
        </a>
        .
      </p>
      <dl className="facts">
        {CLARITY_COOKIES.map(({ name, use }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{text(use)}</dd>
          </div>
        ))}
      </dl>

      <h2>{text({ it: 'Sempre attivi', en: 'Always on' })}</h2>
      <dl className="facts">
        <div>
          <dt>{text({ it: 'Preferenze', en: 'Preferences' })}</dt>
          <dd>
            {text({
              it: 'Tema, lingua, tasti e scelta sui cookie restano nel tuo browser, finché non cancelli i dati del sito.',
              en: 'Theme, language, keys and cookie choice stay in your browser until you clear the site’s data.',
            })}
          </dd>
        </div>
        <div>
          <dt>Hosting</dt>
          <dd>
            {text({
              it: 'Il sito è su GitHub Pages: GitHub registra l’indirizzo IP dei visitatori per motivi di sicurezza. ',
              en: 'The site runs on GitHub Pages: GitHub logs visitors’ IP addresses for security purposes. ',
            })}
            <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
              {text({
                it: 'Informativa di GitHub',
                en: 'GitHub Privacy Statement',
              })}
            </a>
          </dd>
        </div>
        <div>
          <dt>{text({ it: 'Copertine dei libri', en: 'Book covers' })}</dt>
          <dd>
            {text({
              it: 'Quando apri un libro, la copertina può arrivare dai server di Amazon o Google, che ricevono il tuo indirizzo IP. Resta nella cache del browser per 30 giorni.',
              en: 'When you open a book, its cover may come from Amazon or Google servers, which receive your IP address. It stays in the browser cache for 30 days.',
            })}
          </dd>
        </div>
      </dl>
      <p className="also">
        {text({
          it: 'Per hosting e copertine la base giuridica è il legittimo interesse a far funzionare il sito e a tenerlo sicuro.',
          en: 'For hosting and covers the legal basis is the legitimate interest in running the site and keeping it secure.',
        })}
      </p>

      <h2>{text({ it: 'I tuoi diritti', en: 'Your rights' })}</h2>
      <p>
        {text({
          it: 'Puoi revocare il consenso da questa pagina in qualsiasi momento, senza effetti sui dati già raccolti. Puoi anche chiedere accesso, rettifica, cancellazione, limitazione, portabilità dei dati e opporti al trattamento, scrivendomi su ',
          en: 'You can withdraw consent on this page at any time, without affecting data already collected. You can also ask for access, rectification, erasure, restriction and portability of your data, and object to processing, by writing to me on ',
        })}
        <a href={linkedIn?.url}>LinkedIn</a>
        {text({
          it: ', e presentare un reclamo al ',
          en: ', and lodge a complaint with the ',
        })}
        <a href="https://www.garanteprivacy.it">
          {text({
            it: 'Garante per la protezione dei dati personali',
            en: 'Italian data protection authority',
          })}
        </a>
        .
      </p>
      <p>
        {text({
          it: 'Ultimo aggiornamento: 30 dicembre 2026.',
          en: 'Last updated: 30 December 2026.',
        })}
      </p>
    </Page>
  );
}
