import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight, Award, Download, GraduationCap, Languages, MapPin, Sparkles } from 'lucide-react';
import { ContactLinks, StatusChip, Toast, type ContactLink } from './components/LucianElements';
import { GooeyMenu } from './components/GooeyMenu';
import { buildUtilityItems, type Theme } from './components/utilityItems';
import { BrandMark } from './components/BrandMark';
import { SiteHeader } from './components/SiteHeader';
import { Coursework } from './components/Coursework';
import { ProjectArtifact } from './components/ProjectArtifact';
import { Portrait } from './components/Portrait';
import { HeroBackdrop } from './components/HeroBackdrop';
import { onIdle, whenIntroDone } from './components/motion';
import { GridBeamBackground } from './components/GridBeamBackground';
import { Skills3D } from './components/Skills3D';
import { CertificatesSection } from './components/CertificatesSection';
import {
  certificates, copy, courseTracks, honors, profile, projects, skillGroups, type Locale, type Project,
} from './data/portfolio';

function readLocale(): Locale {
  try { return localStorage.getItem('portfolio-locale') === 'vi' ? 'vi' : 'en'; } catch { return 'en'; }
}
function readTheme(): Theme {
  try { return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'; } catch { return 'dark'; }
}

function SectionHeading({ id, kicker, title, lead }: { id: string; kicker: string; title: string; lead?: string }) {
  return (
    <header className="section-heading">
      <p className="label">{kicker}</p>
      <h2 id={id + '-title'}>{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </header>
  );
}

export function App() {
  const [locale, setLocale] = useState<Locale>(readLocale);
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [toast, setToast] = useState('');
  const t = copy[locale];
  const dismissToast = useCallback(() => setToast(''), []);
  const cvHref = import.meta.env.BASE_URL + profile.cv;

  // React has replaced the prerendered markup: drop the marker (also reveals the page for Vietnamese visitors).
  useLayoutEffect(() => { document.getElementById('root')?.removeAttribute('data-prerendered'); }, []);

  // Motion system (GSAP ScrollTrigger + Lenis) is loaded after the first idle moment so it never delays
  // the first paint; it is skipped where matchMedia is unavailable (tests, very old browsers).
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    let dispose: (() => void) | undefined;
    let alive = true;
    let cancelIdle = () => {};
    const cancelIntro = whenIntroDone(() => {
      cancelIdle = onIdle(() => {
        import('./motion/motionSystem').then(({ initMotion }) => { if (alive) dispose = initMotion(); });
      }, 2500);
    });
    return () => { alive = false; cancelIntro(); cancelIdle(); dispose?.(); };
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    try { localStorage.setItem('portfolio-locale', locale); } catch { /* Language still works without storage. */ }
  }, [locale]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#000000' : '#fafafa');
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Theme still works without storage. */ }
  }, [theme]);

  const navItems = useMemo(() => (['about', 'projects', 'focus', 'coursework', 'education', 'certificates', 'contact'] as const)
    .map(id => ({ id, label: t.nav[id] })), [t]);

  // Template entries (sample: true) are documentation only and never rendered.
  const shownProjects = projects.filter(project => !project.sample);
  const personalProjects = shownProjects.filter(project => project.kind === 'personal');
  const teamProjects = shownProjects.filter(project => project.kind === 'team');
  const projectCard = (project: Project, index: number) => (
    <article className="project panel" key={project.id} id={'project-' + project.id} aria-labelledby={'project-' + project.id + '-title'}>
      <div className="project-head">
        <span className="mono project-index">{String(index + 1).padStart(2, '0')}</span>
        <p className="label">{project.category[locale]} · {project.team[locale]}{project.period ? ` · ${project.period}` : ''}</p>
        <h4 id={'project-' + project.id + '-title'}>{project.title}</h4>
      </div>
      {project.image && <ProjectArtifact image={project.image} locale={locale} />}
      <div className="project-body">
        <dl className="data-rows">
          <div><dt>{t.problem}</dt><dd>{project.problem[locale]}</dd></div>
          <div><dt>{t.contribution}</dt><dd>{project.contribution[locale]}</dd></div>
          <div><dt>{t.approach}</dt><dd>{project.approach[locale]}</dd></div>
          <div><dt>{t.outcome}</dt><dd>{project.outcome[locale]}</dd></div>
        </dl>
        <ul className="stack" aria-label="Stack">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
        <div className="project-links">
          {project.href && <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">{t.source}<ArrowUpRight aria-hidden="true" /><span className="sr-only"> ({t.newTab})</span></a>}
          {project.demo && <a className="text-link" href={project.demo} target="_blank" rel="noopener noreferrer">{t.demo}<ArrowUpRight aria-hidden="true" /><span className="sr-only"> ({t.newTab})</span></a>}
        </div>
      </div>
    </article>
  );

  const contactLinks: ContactLink[] = [
    { key: 'email', title: t.emailMe, detail: profile.email, href: profile.email, kind: 'copy', icon: 'mail' },
    { key: 'linkedin', title: 'LinkedIn', detail: 'in/levonghiahiep', href: profile.linkedin, kind: 'external', icon: 'linkedin' },
    { key: 'github', title: 'GitHub', detail: 'github.com/benhiepcse', href: profile.github, kind: 'external', icon: 'github' },
    { key: 'cv', title: t.cvCta, detail: 'PDF · resume.pdf', href: cvHref, kind: 'download', icon: 'cv' },
    { key: 'phone', title: t.phone, detail: profile.phone, href: profile.phoneHref, kind: 'tel', icon: 'phone' },
  ];

  // Utility menu entries (Appearance, Language). Declared in components/utilityItems.tsx.
  const utilityItems = buildUtilityItems({ theme, setTheme, locale, setLocale, t });

  return (
    <>
      <GridBeamBackground />
      <a className="skip-link" href="#main-content">{t.skip}</a>
      <SiteHeader
        brand={<BrandMark label={t.homeLabel} theme={theme} />}
        items={navItems}
        label={t.navLabel}
        openLabel={t.menuOpen}
        closeLabel={t.menuClose}
      />
      <Toast message={toast} dismiss={dismissToast} label={t.dismiss} />
      <GooeyMenu items={utilityItems} locale={locale} changeKey={theme + locale} labels={{ menu: t.utilityMenu, open: t.utilityOpen, close: t.utilityClose, done: t.settingsDone, saved: t.settingsSaved }} />

      <main id="main-content">
        {/* Home */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <HeroBackdrop theme={theme} />
          <div className="page hero-grid">
            <div className="hero-copy">
              <StatusChip>{t.availability}</StatusChip>
              <h1 id="hero-title">{profile.name}</h1>
              <p className="hero-role">{t.role}</p>
              <p className="hero-intro">{t.intro}</p>
              <p className="hero-edu"><GraduationCap aria-hidden="true" />{t.educationLine}</p>
              <ul className="hero-focus" aria-label={t.focusLabel}>
                {t.focusAreas.map(area => <li key={area}>{area}</li>)}
              </ul>
              <div className="hero-actions">
                <a className="button primary" href="#projects">{t.primaryCta}<ArrowDown aria-hidden="true" /></a>
                <a className="button secondary" href={cvHref} download onClick={() => setToast(t.cvRequested)}>{t.cvCta}<Download aria-hidden="true" /></a>
                <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">{t.github}<ArrowUpRight aria-hidden="true" /><span className="sr-only"> ({t.newTab})</span></a>
              </div>
            </div>
            {profile.portrait ? (
              <Portrait data={profile.portrait} alt={profile.portrait.alt[locale]} />
            ) : (
              <dl className="hero-facts">
                {t.facts.map(([term, value]) => <div key={term} className="glass"><dt>{term}</dt><dd>{value}</dd></div>)}
              </dl>
            )}
          </div>
        </section>

        {/* About */}
        <section className="section page about" id="about" aria-labelledby="about-title">
          <SectionHeading id="about" kicker={t.aboutKicker} title={t.aboutTitle} />
          <div className="about-grid">
            <div className="about-copy">{t.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            <aside className="panel research">
              <p className="label">{t.researchLabel}</p>
              <p className="research-q">{t.research}</p>
            </aside>
          </div>
        </section>

        {/* Projects: personal and team-work */}
        <section className="section page" id="projects" aria-labelledby="projects-title">
          <SectionHeading id="projects" kicker={t.workKicker} title={t.workTitle} lead={t.workLead} />
          <div className="project-group">
            <h3 className="group-title">{t.personalTitle}<span className="mono">{String(personalProjects.length).padStart(2, '0')}</span></h3>
            {personalProjects.length
              ? <div className="project-list">{personalProjects.map(projectCard)}</div>
              : <p className="panel project-empty"><Sparkles aria-hidden="true" />{t.personalEmpty}</p>}
          </div>
          <div className="project-group">
            <h3 className="group-title">{t.teamTitle}<span className="mono">{String(teamProjects.length).padStart(2, '0')}</span></h3>
            <div className="project-list">{teamProjects.map(projectCard)}</div>
          </div>
        </section>

        {/* Skills */}
        <section className="section page" id="focus" aria-labelledby="focus-title">
          <SectionHeading id="focus" kicker={t.skillsKicker} title={t.skillsTitle} lead={t.skillsLead} />
          <Skills3D groups={skillGroups} locale={locale} aiTitle={t.aiFields} toolsTitle={t.toolsTitle} />
        </section>

        {/* Coursework */}
        <section className="section page" id="coursework" aria-labelledby="coursework-title">
          <SectionHeading id="coursework" kicker={t.courseKicker} title={t.courseTitle} lead={t.courseLead} />
          <Coursework
            tracks={courseTracks}
            locale={locale}
            text={{ tabs: t.courseTabs, completed: t.completed, upcoming: t.upcoming, pending: t.pending, scoreLabel: t.scoreLabel }}
          />
        </section>

        {/* Education & honors */}
        <section className="section page" id="education" aria-labelledby="education-title">
          <SectionHeading id="education" kicker={t.eduKicker} title={t.eduTitle} />
          <div className="panel education">
            <div className="university">
              <span className="university-logo"><img src={import.meta.env.BASE_URL + 'hcmut-logo-160.png'} alt={locale === 'en' ? 'HCMUT logo (Bách Khoa)' : 'Logo Trường Đại học Bách khoa (HCMUT)'} width="160" height="162" decoding="async" /></span>
              <div>
                <h3>{t.university}</h3>
                <p>{t.degree}</p>
              </div>
            </div>
            <dl className="data-rows edu-rows">
              <div><dt>{locale === 'en' ? 'Period' : 'Thời gian'}</dt><dd className="mono">{t.period}</dd></div>
              <div><dt>{locale === 'en' ? 'Standing' : 'Năm học'}</dt><dd>{t.standing}</dd></div>
              <div><dt>{t.gpa}</dt><dd className="mono">3.4 / 4.0</dd></div>
              <div><dt>{t.courseKicker}</dt><dd>{t.courseworkLine} <a href="#coursework">{t.seeCoursework}</a></dd></div>
            </dl>
          </div>
          <div className="edu-side">
            <div className="panel">
              <h3><Award aria-hidden="true" />{t.honorsTitle}</h3>
              <ul className="list-rows">
                {honors.map(honor => (
                  <li key={honor.semester}><span>{honor.title[locale]} · HCMUT</span><span className="mono muted">{t.semester} {honor.semester}</span></li>
                ))}
              </ul>
            </div>
            <div className="panel">
              <h3><Languages aria-hidden="true" />{t.languagesTitle}</h3>
              <ul className="list-rows">
                {t.languages.map(([language, level]) => <li key={language}><span>{language}</span><span className="mono muted">{level}</span></li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* Certificates */}
        <CertificatesSection items={certificates} locale={locale} t={t} />
      </main>

      <footer className="section page footer" id="contact" aria-labelledby="contact-title">
        <div className="contact-grid">
          <div>
            <SectionHeading id="contact" kicker={t.contactKicker} title={t.contactTitle} />
            <p className="section-lead">{t.contactLead}</p>
            <p className="muted contact-location"><MapPin aria-hidden="true" />{profile.location[locale]}</p>
          </div>
          <ContactLinks
            links={contactLinks}
            notify={setToast}
            text={{ newTab: t.newTab, opening: t.opening, opened: t.opened, openingMail: t.openingMail, calling: t.calling, cvRequested: t.cvRequested, copyHint: t.copyHint, copied: t.emailCopied, copyFailed: t.copyFailed }}
          />
        </div>
        <div className="footer-note">
          <span>© 2026 {profile.name}</span>
          <a href="#top">{t.back}<ArrowUpRight aria-hidden="true" /></a>
        </div>
      </footer>
    </>
  );
}

export default App;
