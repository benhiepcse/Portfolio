import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  localStorage.clear();
  document.documentElement.lang = 'en';
  delete document.documentElement.dataset.theme;
  document.documentElement.classList.remove('intro-pending');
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

  it('shows certificates as a section on the home page', () => {
    render(<App />);
    expect(screen.getAllByRole('link', { name: 'Certificates' })[0]).toHaveAttribute('href', '#certificates');
    const section = document.getElementById('certificates')!;
    expect(within(section).getByRole('heading', { level: 2, name: 'Certificates' })).toBeInTheDocument();
    expect(within(section).getByText(/certificates will be added here soon/i)).toBeInTheDocument();
    expect(document.getElementById('projects')).not.toBeNull();
  });

  it('shows education facts once, without the GPA–scholarship–IELTS tiles', () => {
    render(<App />);
    const education = document.getElementById('education')!;
    expect(within(education).getByText('3.4 / 4.0')).toBeInTheDocument();
    expect(within(education).getAllByText(/academic encouragement scholarship \(type 3\)/i)).toHaveLength(2);
    expect(within(education).getByText('IELTS 6.5')).toBeInTheDocument();
    expect(within(education).queryByText('Scholarships')).not.toBeInTheDocument();
  });

  it('switches the interface language to Vietnamese with the keyboard', async () => {
    const user = userEvent.setup();
    render(<App />);
    const fab = screen.getByRole('button', { name: /open settings menu/i });
    fab.focus();
    await user.keyboard('{Enter}');
    expect(fab).toHaveAttribute('aria-expanded', 'true');
    // Opened from the keyboard: focus lands on the first control (Appearance switch); Tab reaches Language.
    expect(screen.getByRole('switch', { name: /dark mode/i })).toHaveFocus();
    await user.keyboard('{Tab}');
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
    // The Settings sheet stays open while the language is chosen.
    expect(screen.getByRole('button', { name: /đóng menu cài đặt/i })).toHaveAttribute('aria-expanded', 'true');
  });

  it('closes the language list with Escape and returns focus', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /open settings menu/i }));
    expect(screen.getByRole('dialog', { name: 'Settings' })).toBeInTheDocument();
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
    expect(within(screen.getByRole('dialog', { name: 'Settings' })).getByRole('group', { name: 'Appearance' })).toBeInTheDocument();
    const toggle = screen.getByRole('switch', { name: /dark mode/i });
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('portfolio-theme')).toBe('light');
  });

  it('keeps the closed Settings sheet out of the tab order and closes with Escape, Done or an outside click', async () => {
    const user = userEvent.setup();
    render(<App />);
    const fab = screen.getByRole('button', { name: /open settings menu/i });
    const sheet = document.querySelector<HTMLElement>('.u410-s')!;
    expect(sheet).toHaveAttribute('inert');
    expect(sheet).toHaveAttribute('aria-hidden', 'true');
    await user.click(fab);
    expect(sheet).not.toHaveAttribute('inert');
    expect(within(sheet).getByRole('group', { name: 'Language' })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(fab).toHaveAttribute('aria-expanded', 'false');
    expect(fab).toHaveFocus();
    await user.click(fab);
    await user.click(document.querySelector('#about h2')!);
    expect(fab).toHaveAttribute('aria-expanded', 'false');
    await user.click(fab);
    await user.click(within(sheet).getByRole('button', { name: 'Done' }));
    expect(document.querySelector('.u410-live')).toHaveTextContent('Settings saved');
    expect(document.querySelector('.u410-go')).toHaveClass('is-ok');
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
      'Math & Science9', 'Programming & Algorithms3', 'Computer Systems5', 'Software Engineering2', 'AI / ML1',
    ]);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    const panel = screen.getByRole('tabpanel');
    expect(panel).toHaveTextContent('Linear Algebra');
    // Transcript data: code, score and letter grade; courses without a grade stay Pending.
    expect(within(panel).getByText(/MT1003/)).toBeInTheDocument();
    expect(within(panel).getByLabelText('Score and grade: 9.4 A')).toBeInTheDocument();
    expect(within(panel).getAllByText('Pending')).toHaveLength(1);
    tabs[0].focus();
    await user.keyboard('{ArrowLeft}');
    expect(tabs[4]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[4]).toHaveFocus();
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Machine Learning');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Upcoming');
  });

  it('opens external contact links in a new tab and keeps phone native', () => {
    render(<App />);
    const contact = document.getElementById('contact')!;
    expect(Array.from(contact.querySelectorAll('.u402-b')).map(link => link.getAttribute('data-brand'))).toEqual(['email', 'linkedin', 'github', 'cv', 'phone']);
    const linkedin = within(contact).getByRole('link', { name: /linkedin/i });
    expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/levonghiahiep/');
    expect(linkedin).toHaveAttribute('target', '_blank');
    expect(linkedin).toHaveAttribute('rel', 'noopener noreferrer');
    expect(within(contact).getByRole('link', { name: /github/i })).toHaveAttribute('target', '_blank');
    expect(within(contact).queryByRole('link', { name: /email/i })).not.toBeInTheDocument();
    const phone = within(contact).getByRole('link', { name: /phone/i });
    expect(phone).toHaveAttribute('href', 'tel:+84906334777');
    expect(phone).not.toHaveAttribute('target');
    expect(within(contact).getByRole('link', { name: /download cv/i })).toHaveAttribute('href', expect.stringContaining('resume.pdf'));
  });

  it('copies the email address instead of opening a mail app and confirms with a toast', async () => {
    const user = userEvent.setup();
    render(<App />);
    const contact = document.getElementById('contact')!;
    const button = within(contact).getByRole('button', { name: /copy email: work\.levonghiahiep@gmail\.com/i });
    await user.click(button);
    expect(await navigator.clipboard.readText()).toBe('work.levonghiahiep@gmail.com');
    const toast = document.querySelector<HTMLElement>('.u435')!;
    expect(await within(toast).findByText('Email address copied')).toBeInTheDocument();
  });

  it('keeps template entries out of the page and renders real certificates and image-less projects', async () => {
    render(<App />);
    expect(screen.queryByText('Machine Learning Specialization')).not.toBeInTheDocument();
    expect(screen.queryByText('Real-time Webcam Object Detection')).not.toBeInTheDocument();
    const { certificates, copy } = await import('../data/portfolio');
    const { CertificatesSection } = await import('../components/CertificatesSection');
    const real = { ...certificates[0], sample: false, date: '2027-03' };
    const { container } = render(<CertificatesSection items={[real]} locale="en" t={copy.en} />);
    const card = within(container);
    expect(card.getByRole('heading', { level: 3, name: 'Machine Learning Specialization' })).toBeInTheDocument();
    expect(card.getByText('Coursera · Specialization')).toBeInTheDocument();
    expect(card.getByText('Advanced Learning Algorithms')).toBeInTheDocument();
    expect(card.getByRole('link', { name: /verify credential/i })).toHaveAttribute('target', '_blank');
  });

});
