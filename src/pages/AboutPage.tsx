import { useState } from 'react';

import { CV } from '../content/cv';
import { ExportDialog } from '../cv-export/ExportDialog';
import { useText } from '../preferences/preferences';
import stars from '../ui/art/stars-about.svg?raw';
import { Page } from '../ui/Page';
import { Portrait } from '../ui/Portrait';

export function AboutPage() {
  const text = useText();
  const [exporting, setExporting] = useState(false);
  const elsewhere = CV.links.filter((link) => link.label !== 'arnaldo.link');

  return (
    <div className="with-portrait">
      <Page
        name="about"
        crumbs={['about']}
        title={
          <>
            About & <em>{text({ it: 'contatti.', en: 'contacts.' })}</em>
          </>
        }
        subtitle={text({
          it: 'Chi sono e dove trovarmi.',
          en: 'Who I am and where to find me.',
        })}
      >
        <p className="lead">
          {text({
            it: 'Sono Arnaldo Crescente, Full Stack Software Engineer e Technical Leader. Amo il mio lavoro e mi impegno a migliorare le mie competenze, per offrire soluzioni sempre più efficienti e innovative.',
            en: 'I am Arnaldo Crescente, Full Stack Software Engineer and Technical Leader. I love my work and keep improving my skills, to deliver increasingly efficient and innovative solutions.',
          })}
        </p>
        <p>
          {text({
            it: 'Al lavoro seguo il sistema end-to-end, tra backend, frontend, cloud e dati, e realizzo agenti AI. Negli ultimi tempi ho iniziato a studiare per ricoprire al meglio anche il ruolo di data engineer.',
            en: 'At work I follow the system end to end, across backend, frontend, cloud and data, and I build AI agents. Lately I have started studying to do the data engineer role well too.',
          })}
        </p>
        <p>
          {text({
            it: 'Fuori dal lavoro suono la chitarra e faccio trekking. Il rugby mi ha insegnato il rispetto per i compagni e l’importanza del gioco di squadra, valori che porto nel ruolo di tech leader. Cucino, lavoro il legno e il ferro.',
            en: 'Outside work I play the guitar and go trekking. Rugby taught me respect for my teammates and the importance of teamwork, values I bring to my role as a tech leader. I cook, and I work wood and iron.',
          })}
        </p>
        <Portrait stars={stars} />

        <h2>{text({ it: 'Contatti', en: 'Contacts' })}</h2>
        <dl className="facts">
          {elsewhere.map((link) => (
            <div key={link.url}>
              <dt>{link.label.split('.')[0]}</dt>
              <dd>
                <a href={link.url} rel="me">
                  {link.label}
                </a>
              </dd>
            </div>
          ))}
          <div>
            <dt>cv</dt>
            <dd>
              <button
                type="button"
                className="link"
                onClick={() => setExporting(true)}
              >
                {text({
                  it: 'scarica il PDF, in italiano o inglese',
                  en: 'download the PDF, in Italian or English',
                })}
              </button>
            </dd>
          </div>
        </dl>

        <h2>Colophon</h2>
        <p>
          {text({
            it: 'Ispirato all’arte, con quel tocco di digitale che lo rende unico. Caratteri: Fraunces, Instrument Serif, JetBrains Mono. ',
            en: 'Inspired by art, with the digital touch that makes it unique. Typefaces: Fraunces, Instrument Serif, JetBrains Mono. ',
          })}
          <a href="https://github.com/arnaldocrescente/oh-my-web">
            {text({ it: 'Codice sorgente', en: 'Source code' })}
          </a>
          .
        </p>
      </Page>
      <ExportDialog open={exporting} onClose={() => setExporting(false)} />
    </div>
  );
}
