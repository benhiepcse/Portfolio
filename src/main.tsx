import { StrictMode, startTransition } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import './fonts.css';
import './index.css';
import App from './App';

const container = document.getElementById('root')!;
// The build prerenders the page into #root so text and the portrait paint before JavaScript runs.
// React then renders the real, interactive page in place (same markup for English visitors).
if (container.hasAttribute('data-prerendered')) document.documentElement.classList.add('prerendered');

const root = createRoot(container);
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
if (document.documentElement.classList.contains('intro-pending')) {
  // The page is hidden behind the intro: render in a transition so React yields to the intro's frames
  // instead of blocking the main thread in one long task.
  startTransition(() => root.render(app));
} else {
  flushSync(() => root.render(app));
}
