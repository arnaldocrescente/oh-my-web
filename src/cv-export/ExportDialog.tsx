import { useEffect, useRef, useState, type FormEvent } from 'react';

import { parseContacts, type ContactField } from '../domain/contacts';
import { LANGS, type Lang, type Localized } from '../domain/localized';
import { usePreferences, useText } from '../preferences/preferences';
import { exportCv } from './export-cv';

interface Props {
  open: boolean;
  onClose: () => void;
  onExport?: typeof exportCv;
}

export function ExportDialog({ open, onClose, onExport = exportCv }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  if (!open) return null;
  return (
    <dialog
      ref={dialog}
      className="export-dialog"
      aria-labelledby="export-title"
      onClose={onClose}
    >
      {/* Unmounted on close, so typed contacts do not outlive the dialog. */}
      <ExportForm onExport={onExport} onClose={() => dialog.current?.close()} />
    </dialog>
  );
}

type Status = 'idle' | 'working' | 'failed';

const LANG_NAMES: Record<Lang, Localized> = {
  it: { it: 'Italiano', en: 'Italian' },
  en: { it: 'Inglese', en: 'English' },
};

function ExportForm({
  onExport,
  onClose,
}: {
  onExport: typeof exportCv;
  onClose: () => void;
}) {
  const text = useText();
  const { lang } = usePreferences();
  const [langs, setLangs] = useState<readonly Lang[]>([lang]);
  const [invalid, setInvalid] = useState<readonly ContactField[]>([]);
  const [status, setStatus] = useState<Status>('idle');

  const toggle = (value: Lang) =>
    setLangs(
      LANGS.filter((l) =>
        l === value ? !langs.includes(l) : langs.includes(l),
      ),
    );

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = parseContacts({
      email: String(form.get('email')),
      phone: String(form.get('phone')),
    });
    if (!parsed.ok) {
      setInvalid(parsed.invalid);
      return;
    }
    setInvalid([]);
    setStatus('working');
    try {
      await onExport(langs, parsed.contacts);
      onClose();
    } catch (error) {
      console.error('CV export failed', error);
      setStatus('failed');
    }
  };

  const errorProps = (field: ContactField) =>
    invalid.includes(field)
      ? { 'aria-invalid': true, 'aria-describedby': `${field}-error` }
      : {};

  return (
    <form onSubmit={submit} noValidate>
      <h2 id="export-title">
        {text({ it: 'Esporta il CV in PDF', en: 'Export the CV to PDF' })}
      </h2>

      <fieldset>
        <legend>{text({ it: 'Lingua', en: 'Language' })}</legend>
        {LANGS.map((value) => (
          <label className="check" key={value}>
            <input
              type="checkbox"
              checked={langs.includes(value)}
              onChange={() => toggle(value)}
            />
            {text(LANG_NAMES[value])}
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>
          {text({
            it: 'Contatti da stampare nel CV',
            en: 'Contacts to print on the CV',
          })}
        </legend>
        <p className="hint">
          {text({
            it: 'Facoltativi: se li lasci vuoti non compaiono. Restano nel browser, non vengono salvati né inviati.',
            en: 'Optional: leave them blank and they will not appear. They stay in the browser and are never saved or sent.',
          })}
        </p>
        <label className="field">
          <span>Email</span>
          <input
            name="email"
            type="email"
            autoComplete="off"
            {...errorProps('email')}
          />
          {invalid.includes('email') && (
            <span className="error" id="email-error">
              {text({
                it: 'Controlla l’indirizzo: manca qualcosa.',
                en: 'Check the address: something is missing.',
              })}
            </span>
          )}
        </label>
        <label className="field">
          <span>{text({ it: 'Telefono', en: 'Phone' })}</span>
          <input
            name="phone"
            type="tel"
            autoComplete="off"
            {...errorProps('phone')}
          />
          {invalid.includes('phone') && (
            <span className="error" id="phone-error">
              {text({
                it: 'Usa solo cifre, spazi e prefisso, per esempio +39.',
                en: 'Use digits, spaces and a prefix only, for example +39.',
              })}
            </span>
          )}
        </label>
      </fieldset>

      {status === 'failed' && (
        <p className="error" role="alert">
          {text({
            it: 'Non sono riuscito a creare il PDF. Riprova.',
            en: 'The PDF could not be created. Try again.',
          })}
        </p>
      )}

      <div className="btn-row">
        <button
          className="btn primary"
          type="submit"
          disabled={!langs.length || status === 'working'}
        >
          {status === 'working'
            ? text({ it: 'preparo il PDF…', en: 'preparing the PDF…' })
            : text({ it: 'scarica', en: 'download' })}
        </button>
        <button className="btn" type="button" onClick={onClose}>
          {text({ it: 'annulla', en: 'cancel' })}
        </button>
      </div>
    </form>
  );
}
