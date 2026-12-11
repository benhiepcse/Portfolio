import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight, Award, Download, GraduationCap, Languages, MapPin } from 'lucide-react';
import { ContactLinks, StatusChip, Toast, type ContactLink } from './components/LucianElements';
import { GooeyMenu } from './components/GooeyMenu';
import { buildUtilityItems, type Theme } from './components/utilityItems';
import { BrandMark } from './components/BrandMark';
import { SiteHeader } from './components/SiteHeader';
import { Coursework } from './components/Coursework';
import { ProjectArtifact } from './components/ProjectArtifact';
import { Portrait } from './components/Portrait';
import WebThreads from './components/WebThreads';
import {
  appliedSkills, copy, courseTracks, generalSkills, honors, plannedStudies, profile, projects, studyFocus, type Locale,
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
  const [threadsFailed, setThreadsFailed] = useState(false);
  const t = copy[locale];
  const dismissToast = useCallback(() => setToast(''), []);
  const cvHref = import.meta.env.BASE_URL + profile.cv;

  useEffect(() => {
    document.documentElement.lang = locale;
    try { localStorage.setItem('portfolio-locale', locale); } catch { /* Language still works without storage. */ }
  }, [locale]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#000000' : '#fafafa');
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Theme still works without storage. */ }
  }, [theme]);

  const navItems = useMemo(() => (['about', 'projects', 'studies', 'focus', 'coursework', 'education', 'contact'] as const)
    .map(id => ({ id, label: t.nav[id] })), [t]);

  const contactLinks: ContactLink[] = [
    { key: 'email', title: t.emailMe, detail: profile.email, href: 'mailto:' + profile.email, kind: 'mail', icon: 'mail' },
    { key: 'linkedin', title: 'LinkedIn', detail: 'in/levonghiahiep', href: profile.linkedin, kind: 'external', icon: 'linkedin' },
    { key: 'github', title: 'GitHub', detail: 'github.com/benhiepcse', href: profile.github, kind: 'external', icon: 'github' },
    { key: 'cv', title: t.cvCta, detail: 'PDF · resume.pdf', href: cvHref, kind: 'download', icon: 'cv' },
    { key: 'phone', title: t.phone, detail: profile.phone, href: profile.phoneHref, kind: 'tel', icon: 'phone' },
  ];

  // Utility menu entries (Appearance, Language). Declared in components/utilityItems.tsx.
  const utilityItems = buildUtilityItems({ theme, setTheme, locale, setLocale, t });

  return (
    <>
      <a className="skip-link" href="#main-content">{t.skip}</a>
      <SiteHeader
        brand={<BrandMark label={t.homeLabel} theme={theme} />}
        items={navItems}
        label={t.navLabel}
        openLabel={t.menuOpen}
        closeLabel={t.menuClose}
      />
      <Toast message={toast} dismiss={dismissToast} label={t.dismiss} />
      <GooeyMenu items={utilityItems} locale={locale} labels={{ menu: t.utilityMenu, open: t.utilityOpen, close: t.utilityClose }} />

      <main id="main-content">
        {/* Home */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-backdrop" aria-hidden="true">
            {threadsFailed
              ? <div className="hero-fallback" />
              : <WebThreads key={theme} lightMode={theme === 'light'} brightness={theme === 'dark' ? 0.6 : 0.9} opacity={theme === 'dark' ? 1 : 0.55} onUnavailable={() => setThreadsFailed(true)} />}
            <div className="hero-scrim" />
            <div className="grain" />
          </div>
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

        {/* Selected work */}
        <section className="section page" id="projects" aria-labelledby="projects-title">
          <SectionHeading id="projects" kicker={t.workKicker} title={t.workTitle} lead={t.workLead} />
          <div className="project-list">
            {projects.map((project, index) => (
              <article className="project panel" key={project.id} id={'project-' + project.id} aria-labelledby={'project-' + project.id + '-title'}>
                <div className="project-head">
                  <span className="mono project-index">{String(index + 1).padStart(2, '0')}</span>
                  <p className="label">{project.category[locale]} · {project.team[locale]}</p>
                  <h3 id={'project-' + project.id + '-title'}>{project.title}</h3>
                </div>
                <ProjectArtifact type={project.visual} locale={locale} label={t.evidence} />
                <div className="project-body">
                  <dl className="data-rows">
                    <div><dt>{t.problem}</dt><dd>{project.problem[locale]}</dd></div>
                    <div><dt>{t.contribution}</dt><dd>{project.contribution[locale]}</dd></div>
                    <div><dt>{t.approach}</dt><dd>{project.approach[locale]}</dd></div>
                    <div><dt>{t.outcome}</dt><dd>{project.outcome[locale]}</dd></div>
                  </dl>
                  <ul className="stack" aria-label="Stack">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
                  <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">{t.source}<ArrowUpRight aria-hidden="true" /><span className="sr-only"> ({t.newTab})</span></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Planned AI studies */}
        <section className="section page" id="studies" aria-labelledby="studies-title">
          <SectionHeading id="studies" kicker={t.studiesKicker} title={t.studiesTitle} lead={t.studiesLead} />
          <ol className="planned-list">
            {plannedStudies.map(study => (
              <li key={study.id} className="panel">
                <div className="planned-head">
                  <h3>{study.title[locale]}</h3>
                  <StatusChip tone="neutral">{t.plannedStatus}</StatusChip>
                </div>
                <dl className="data-rows compact">
                  <div><dt>{t.question}</dt><dd>{study.question[locale]}</dd></div>
                  <div><dt>{t.deliverable}</dt><dd>{study.deliverable[locale]}</dd></div>
                </dl>
                <p className="mono muted">{study.stack}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Technical focus */}
        <section className="section page" id="focus" aria-labelledby="focus-title">
          <SectionHeading id="focus" kicker={t.focusKicker} title={t.focusTitle} />
          <div className="skills-grid">
            <div className="panel">
              <h3>{t.appliedTitle}</h3>
              <p className="muted small">{t.appliedLead}</p>
              <dl className="skill-rows">
                {appliedSkills.map(skill => (
                  <div key={skill.project}>
                    <dt>{skill.area[locale]}</dt>
                    <dd><span>{skill.items}</span><a href={'#project-' + skill.project}>{t.usedIn} {skill.projectTitle}</a></dd>
                  </div>
                ))}
              </dl>
              <h3 className="sub">{t.generalTitle}</h3>
              <dl className="skill-rows">
                {generalSkills.map(skill => <div key={skill.area.en}><dt>{skill.area[locale]}</dt><dd><span>{skill.items}</span></dd></div>)}
              </dl>
            </div>
            <div className="panel">
              <h3>{t.studyTitle}</h3>
              <p className="muted small">{t.studyLead}</p>
              <dl className="skill-rows">
                {studyFocus.map(skill => <div key={skill.area.en}><dt>{skill.area[locale]}</dt><dd><span>{skill.items}</span></dd></div>)}
              </dl>
            </div>
          </div>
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
            text={{ newTab: t.newTab, opening: t.opening, opened: t.opened, openingMail: t.openingMail, calling: t.calling, cvRequested: t.cvRequested }}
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
