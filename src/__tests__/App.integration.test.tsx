import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  localStorage.clear();
  document.documentElement.lang = 'en';
  delete document.documentElement.dataset.theme;
});

describe('AI Engineer portfolio', () => {
  it('introduces the owner, role and actions on Home', () => {
    render(<App />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: 'Lê Võ Nghĩa Hiệp' })).toBeInTheDocument();
    expect(screen.getByText('Computer Engineering student at HCMUT')).toBeInTheDocument();
    expect(screen.getByText(/expected october 2028/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view projects/i })).toHaveAttribute('href', '#projects');
    expect(screen.getAllByRole('link', { name: /download cv/i })[0]).toHaveAttribute('href', expect.stringContaining('resume.pdf'));
    expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute('href', '#top');
    // GPA lives in Education, not Home.
    expect(within(document.getElementById('top')!).queryByText(/3\.4/)).not.toBeInTheDocument();
  });

  it('splits projects into personal and team-work groups without planned studies', () => {
    render(<App />);
    const projects = document.getElementById('projects')!;
    expect(within(projects).getByRole('heading', { level: 3, name: /personal projects/i })).toBeInTheDocument();
    expect(within(projects).getByRole('heading', { level: 3, name: /team-work projects/i })).toBeInTheDocument();
    expect(within(projects).getByText(/personal projects are on the way/i)).toBeInTheDocument();
    const titles = within(projects).getAllByRole('heading', { level: 4 }).map(heading => heading.textContent);
    expect(titles).toEqual(['Invigilation Allocation Problem (IAP)', 'Smart E-Mobility Hub', 'Embedded Traffic Light Control System']);
    expect(screen.queryByText(/planned ai studies/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/evidence/i)).not.toBeInTheDocument();
  });

  it('lists AI fields plus languages, frameworks and tools in the skills section', () => {
    render(<App />);
    const skills = document.getElementById('focus')!;
    const cards = within(skills).getAllByRole('heading', { level: 4 }).map(heading => heading.textContent);
    expect(cards).toEqual([
      'Machine Learning', 'Deep Learning', 'Computer Vision', 'Vision-Language Models', 'NLP & LLMs', 'Robot Perception',
      'Programming Languages', 'Frameworks & Libraries', 'Developer Tools',
    ]);
    expect(within(skills).queryByText(/currently studying/i)).not.toBeInTheDocument();
    expect(within(skills).getByText('PyTorch')).toBeInTheDocument();
  });

  it('opens certificates as a separate page and returns home', () => {
    render(<App />);
    expect(screen.getAllByRole('link', { name: 'Certificates' })[0]).toHaveAttribute('href', '#/certificates');
    const go = (hash: string) => act(() => {
      window.history.replaceState(null, '', hash);
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    go('#/certificates');
    expect(screen.getByRole('heading', { level: 1, name: 'Certificates' })).toBeInTheDocument();
    expect(screen.getByText(/certificates will be added here soon/i)).toBeInTheDocument();
    expect(document.getElementById('projects')).toBeNull();
    go('#top');
    expect(document.getElementById('projects')).not.toBeNull();
  });

  it('shows education facts once, without the GPA–scholarship–IELTS tiles', () => {
    render(<App />);
    const education = document.getElementById('education')!;
    expect(within(education).getByText('3.4 / 4.0')).toBeInTheDocument();
    expect(within(education).getAllByText(/academic encouragement scholarship \(type 3\)/i)).toHaveLength(2);
    expect(within(education).getByText('IELTS 6.0')).toBeInTheDocument();
    expect(within(education).queryByText('Scholarships')).not.toBeInTheDocument();
  });

  it('switches the interface language to Vietnamese with the keyboard', async () => {
    const user = userEvent.setup();
    render(<App />);
    const fab = screen.getByRole('button', { name: /open settings menu/i });
    fab.focus();
    await user.keyboard('{Enter}');
    expect(fab).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{ArrowDown}{ArrowDown}');
    expect(screen.getByRole('button', { name: 'Language' })).toHaveFocus();
    await user.keyboard('{Enter}');
    const trigger = screen.getByRole('button', { name: /language: english/i });
    expect(trigger).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{End}{Enter}');
    expect(document.documentElement.lang).toBe('vi');
    expect(localStorage.getItem('portfolio-locale')).toBe('vi');
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('heading', { level: 2, name: /^dự án$/i })).toBeInTheDocument();
    // The parent menu stays open while the language is chosen.
    expect(screen.getByRole('button', { name: /đóng menu cài đặt/i })).toHaveAttribute('aria-expanded', 'true');
  });

  it('closes the language list with Escape and returns focus', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /open settings menu/i }));
    await user.click(screen.getByRole('button', { name: 'Language' }));
    const trigger = screen.getByRole('button', { name: /language: english/i });
    await user.click(trigger);
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveFocus();
    expect(document.documentElement.lang).toBe('en');
  });
});

describe('Portfolio interaction controls', () => {
  it('toggles the theme and stores the preference', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.queryByRole('switch')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /open settings menu/i }));
    await user.click(screen.getByRole('button', { name: 'Appearance' }));
    const toggle = screen.getByRole('switch', { name: /dark mode/i });
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('portfolio-theme')).toBe('light');
  });

  it('keeps utility items out of the tab order while closed and closes with Escape or an outside click', async () => {
    const user = userEvent.setup();
    render(<App />);
    const fab = screen.getByRole('button', { name: /open settings menu/i });
    const items = Array.from(document.querySelectorAll<HTMLButtonElement>('.u460-a'));
    expect(items).toHaveLength(2);
    expect(items.every(item => item.tabIndex === -1)).toBe(true);
    await user.click(fab);
    expect(items.every(item => item.tabIndex === 0)).toBe(true);
    await user.keyboard('{Escape}');
    expect(fab).toHaveAttribute('aria-expanded', 'false');
    expect(fab).toHaveFocus();
    await user.click(fab);
    await user.click(document.querySelector('#about h2')!);
    expect(fab).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens the full-screen menu and closes it with Escape', async () => {
    const user = userEvent.setup();
    render(<App />);
    const open = screen.getByRole('button', { name: /open menu/i });
    await user.click(open);
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '#projects');
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(open).toHaveFocus();
  });

  it('groups coursework into tabs with arrow-key navigation and pending scores', async () => {
    const user = userEvent.setup();
    render(<App />);
    const tabs = screen.getAllByRole('tab');
    expect(tabs.map(tab => tab.textContent)).toEqual([
      'Math & Modeling6', 'Programming & Algorithms3', 'Computer Systems2', 'Software Engineering1', 'AI / ML1',
    ]);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Linear Algebra');
    expect(screen.getAllByText('Pending').length).toBeGreaterThan(0);
    tabs[0].focus();
    await user.keyboard('{ArrowLeft}');
    expect(tabs[4]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[4]).toHaveFocus();
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Machine Learning');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Upcoming');
  });

  it('opens external contact links in a new tab and keeps mail and phone native', () => {
    render(<App />);
    const contact = document.getElementById('contact')!;
    expect(Array.from(contact.querySelectorAll('.u402-b')).map(link => link.getAttribute('data-brand'))).toEqual(['email', 'linkedin', 'github', 'cv', 'phone']);
    const linkedin = within(contact).getByRole('link', { name: /linkedin/i });
    expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/levonghiahiep/');
    expect(linkedin).toHaveAttribute('target', '_blank');
    expect(linkedin).toHaveAttribute('rel', 'noopener noreferrer');
    expect(within(contact).getByRole('link', { name: /github/i })).toHaveAttribute('target', '_blank');
    const email = within(contact).getByRole('link', { name: /email me/i });
    expect(email).toHaveAttribute('href', 'mailto:work.levonghiahiep@gmail.com');
    expect(email).not.toHaveAttribute('target');
    const phone = within(contact).getByRole('link', { name: /phone/i });
    expect(phone).toHaveAttribute('href', 'tel:+84906334777');
    expect(phone).not.toHaveAttribute('target');
    expect(within(contact).getByRole('link', { name: /download cv/i })).toHaveAttribute('href', expect.stringContaining('resume.pdf'));
  });
});
