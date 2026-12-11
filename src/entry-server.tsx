// Build-time prerender entry: renders the default (English, dark) page to static HTML.
import { renderToString } from 'react-dom/server';
import App from './App';

export function render() {
  return renderToString(<App />);
}
