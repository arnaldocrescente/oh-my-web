import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';

import { App } from './app/App';
import './styles/index.css';
import { registerCoverCache } from './ui/cover-cache';

// The previous site used hash routes: keep its links working.
if (location.hash.startsWith('#/')) {
  history.replaceState(null, '', location.hash.slice(1));
}

if (import.meta.env.PROD) registerCoverCache();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
