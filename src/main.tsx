import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import './fonts.css';
import './index.css';
import App from './App';

const container = document.getElementById('root')!;
// The build prerenders the page into #root so text and the portrait paint before JavaScript runs.
// React then renders the real, interactive page in place (same markup for English visitors).
const prerendered = container.hasAttribute('data-prerendered');
if (prerendered) document.documentElement.classList.add('prerendered');

const root = createRoot(container);
flushSync(() => {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
if (prerendered) container.removeAttribute('data-prerendered');
