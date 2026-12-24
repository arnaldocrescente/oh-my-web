import { useState } from 'react';

import { CV } from '../content/cv';
import { ExportDialog } from '../cv-export/ExportDialog';
import { formatMonth, formatPeriod } from '../domain/cv';
import { usePreferences, useText } from '../preferences/preferences';
import { Page } from '../ui/Page';

export function CvPage() {
  const text = useText();
  const { lang } = usePreferences();
  const [exporting, setExporting] = useState(false);

  return (
    <>
      <Page
        name="CV"
        crumbs={['cv']}
        title={
          <>
            Curriculum <em>vitae.</em>
          </>
        }
        subtitle={CV.headline}
      >
        {CV.profile.map((paragraph, index) => (
          <p key={index} className={index === 0 ? 'lead' : undefined}>
            {text(paragraph)}
          </p>
        ))}
        <div className="btn-row">
          <button
            className="btn primary"
            type="button"
            onClick={() => setExporting(true)}
          >
            {text({ it: 'esporta in PDF', en: 'export to PDF' })}
            <span className="arrow">↓</span>
          </button>
        </div>

        <h2>{text({ it: 'Esperienza', en: 'Experience' })}</h2>
        {CV.employments.map((employment) => (
          <section className="employment" key={text(employment.company)}>
            <header>
              <h3>{text(employment.company)}</h3>
              <span>{text(employment.location)}</span>
            </header>
            <ol>
              {employment.roles.map((role) => (
                <li key={role.from} data-current={!role.to || undefined}>
                  <div className="period">{formatPeriod(role, lang)}</div>
                  <h4>{text(role.title)}</h4>
                  <p>{text(role.description)}</p>
                  <ul className="chips">
                    {role.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>
        ))}

        <h2>{text({ it: 'Competenze', en: 'Skills' })}</h2>
        <dl className="facts">
          {CV.skills.map((skill) => (
            <div key={text(skill.label)}>
              <dt>{text(skill.label)}</dt>
              <dd>{text(skill.items)}</dd>
            </div>
          ))}
        </dl>

        <h2>{text({ it: 'Istruzione', en: 'Education' })}</h2>
        {CV.education.map((item) => (
          <section className="education" key={item.date}>
            <div className="period">{formatMonth(item.date, lang)}</div>
            <h4>{text(item.title)}</h4>
            <p>
              {item.institution}, {text(item.location)}
            </p>
            {item.detail && <p>{text(item.detail)}</p>}
          </section>
        ))}
      </Page>
      <ExportDialog open={exporting} onClose={() => setExporting(false)} />
    </>
  );
}
