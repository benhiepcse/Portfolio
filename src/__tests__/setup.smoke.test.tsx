import { existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('Portfolio baseline setup', () => {
  it('renders the application shell and includes the current CV', () => {
    const pdfPath = resolve(process.cwd(), 'public/resume.pdf');
    expect(existsSync(pdfPath)).toBe(true);
    expect(statSync(pdfPath).size).toBeGreaterThan(1000);
    render(<App />);
    expect(screen.getByRole('main')).toBeInTheDocument();
  });
});
