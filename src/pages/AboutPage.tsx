import { useState } from 'react';

import { CV } from '../content/cv';
import { ALSO_TOUCHED, STACK } from '../content/stack';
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
          it: 'Chi sono, dove trovarmi, con cosa lavoro.',
          en: 'Who I am, where to find me, what I work with.',
        })}
      >
        <p className="lead">
          {text({
            it: 'Sono Arnaldo Crescente, Senior Full Stack Engineer e Solution Architect. Amo il mio lavoro e mi impegno a migliorare le mie competenze, per offrire soluzioni sempre più efficienti e innovative.',
            en: 'I am Arnaldo Crescente, Senior Full Stack Engineer and Solution Architect. I love my work and keep improving my skills, to deliver increasingly efficient and innovative solutions.',
          })}
        </p>
        <p>
          {text({
            it: 'Al lavoro mi occupo del design di distributed platforms, di ownership end-to-end del sistema e di mentoring del team tecnico.',
            en: 'At work I design distributed platforms, own the system end to end and mentor the technical team.',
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

        <h2>{text({ it: 'Stack e strumenti', en: 'Stack and tools' })}</h2>
        <div className="stack">
          {STACK.map((category) => (
            <section className="stack-cat" key={category.label}>
              <h3>{category.label}</h3>
              {category.items.map((item) => (
                <div className="stack-row" key={item.name}>
                  <svg
                    className="stack-glyph"
                    viewBox="0 0 28 28"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: item.glyph }}
                  />
                  <span className="stack-name">
                    {item.name}
                    <span className="sub">{item.detail}</span>
                  </span>
                  {item.years && (
                    <span className="stack-yrs">
                      {item.years} {text({ it: 'anni', en: 'years' })}
                    </span>
                  )}
                </div>
              ))}
            </section>
          ))}
        </div>
        <p className="also">
          {text({ it: 'Usati anche: ', en: 'Also used: ' })}
          {ALSO_TOUCHED.join(', ')}.
        </p>

        <h2>Colophon</h2>
        <p>
          {text({
            it: 'Ispirato alla Notte stellata di Van Gogh e alla Grande onda di Hokusai. Caratteri: Fraunces, Instrument Serif, JetBrains Mono. ',
            en: 'Inspired by Van Gogh’s Starry Night and Hokusai’s Great Wave. Typefaces: Fraunces, Instrument Serif, JetBrains Mono. ',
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
