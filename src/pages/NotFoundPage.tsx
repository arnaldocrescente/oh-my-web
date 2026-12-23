import { Link } from 'react-router';

import { useText } from '../preferences/preferences';
import { Page } from '../ui/Page';

export function NotFoundPage() {
  const text = useText();
  return (
    <Page name="404" crumbs={['404']} title="404">
      <p className="lead">
        {text({
          it: 'Questa pagina non esiste. ',
          en: 'This page does not exist. ',
        })}
        <Link to="/">
          {text({ it: 'Torna alla home', en: 'Back to home' })}
        </Link>
      </p>
    </Page>
  );
}
