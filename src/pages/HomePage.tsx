import { useState } from 'react';
import { Link } from 'react-router';

import { CV } from '../content/cv';
import { ExportDialog } from '../cv-export/ExportDialog';
import { useText } from '../preferences/preferences';
import stars from '../ui/art/stars-home.svg?raw';
import { ListItem } from '../ui/ListItem';
import { Page } from '../ui/Page';
import { Portrait } from '../ui/Portrait';

export function HomePage() {
  const text = useText();
  const [exporting, setExporting] = useState(false);

  return (
    <div className="with-portrait">
      <Page
        name={CV.name}
        crumbs={['home']}
        title={
          <>
            Arnaldo
            <br />
            <em>Crescente.</em>
          </>
        }
        subtitle={CV.headline}
      >
        <p className="lead">
          {text({
            it: 'Ciao, sono Arnaldo! Faccio il software engineer in AgileLab: mi occupo di backend, frontend, cloud e dati, e realizzo agenti AI. Negli ultimi tempi ho iniziato a studiare per ricoprire al meglio anche il ruolo di data engineer. Fuori dal lavoro suono la chitarra, cucino, lavoro il legno e il ferro e, quando c’è il sole, vado a fare trekking.',
            en: 'Hi, I’m Arnaldo! I’m a software engineer at AgileLab: I work on backend, frontend, cloud and data, and I build AI agents. Lately I’ve started studying to do the data engineer role well too. Outside work I play the guitar, cook, work wood and iron and, when the sun is out, go trekking.',
          })}
        </p>
        <div className="btn-row">
          <Link className="btn primary" to="/cv">
            {text({ it: 'il mio percorso', en: 'my career' })}
            <span className="arrow">→</span>
          </Link>
          <button
            className="btn"
            type="button"
            onClick={() => setExporting(true)}
          >
            {text({ it: 'scarica il CV', en: 'download my CV' })}
          </button>
        </div>
        <Portrait stars={stars} />

        <h2>{text({ it: 'In questo momento', en: 'Right now' })}</h2>
        <div className="list">
          <ListItem
            to="/libri/staff"
            meta={text({ it: 'in corso', en: 'in progress' })}
            title="The Staff Engineer’s Path"
            detail={text({
              it: 'Tanya Reilly, la traiettoria IC senior',
              en: 'Tanya Reilly, the senior IC path',
            })}
          />
          <ListItem
            to="/libri/go"
            meta={text({ it: 'non iniziato', en: 'not started' })}
            title="The Go Programming Language"
            detail={text({
              it: 'Donovan e Kernighan, il prossimo sullo scaffale',
              en: 'Donovan and Kernighan, next on the shelf',
            })}
          />
          <ListItem
            to="/personale"
            meta={text({ it: 'personale', en: 'personal' })}
            title={text({ it: 'Fuori dal lavoro', en: 'Outside work' })}
            detail={text({
              it: 'libri sul comodino, legno, ferro e musica',
              en: 'bedside books, wood, iron and music',
            })}
          />
        </div>
      </Page>
      <ExportDialog open={exporting} onClose={() => setExporting(false)} />
    </div>
  );
}
