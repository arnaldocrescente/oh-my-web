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
            it: 'Costruisco sistemi per mestiere e oggetti con le mani per piacere. Scrivo codice pulito e lo difendo in revisione; studio architetture distribuite; suono la chitarra, faccio trekking, lavoro il legno e il ferro.',
            en: 'I build systems for a living and things with my hands for pleasure. I write clean code and defend it in review; I study distributed architectures; I play the guitar, go trekking, and work wood and iron.',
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
            to="/libri/aieng"
            meta={text({ it: 'in lettura', en: 'reading' })}
            title="AI Engineering"
            detail={text({
              it: 'Chip Huyen, sistemi LLM production-ready',
              en: 'Chip Huyen, production-ready LLM systems',
            })}
          />
          <ListItem
            to="/libri/staff"
            meta={text({ it: 'prossimo', en: 'up next' })}
            title="The Staff Engineer’s Path"
            detail={text({
              it: 'Tanya Reilly, la traiettoria IC senior',
              en: 'Tanya Reilly, the senior IC path',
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
