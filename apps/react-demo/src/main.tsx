import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@pf/ui-tokens/tokens.css';
import '@pf/ui-kit/app.css';
import '@pf/demo-bar/element';
import './styles.css';
import { App } from './App';

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
