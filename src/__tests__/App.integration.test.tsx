import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('AI Engineer portfolio', () => {
  it('presents the current CV through a recruiter-focused page', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: /lê võ nghĩa hiệp/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /lê võ nghĩa hiệp/i })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /primary/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /project archive/i })).toBeInTheDocument();
    expect(screen.getByText(/invigilation allocation problem/i)).toBeInTheDocument();
    expect(screen.getAllByText(/vision-language models/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /download cv/i })).toHaveAttribute('href', expect.stringContaining('resume.pdf'));
    expect(screen.getByRole('link', { name: /work.levonghiahiep@gmail.com/i })).toHaveAttribute(
      'href',
      'mailto:work.levonghiahiep@gmail.com',
    );
  });

  it('switches the interface language to Vietnamese', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /switch to vietnamese/i }));

    expect(document.documentElement.lang).toBe('vi');
    expect(screen.getByRole('heading', { level: 2, name: /kho dự án/i })).toBeInTheDocument();
  });
});
