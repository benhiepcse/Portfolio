import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Download, Github, Mail, MapPin, Phone, Linkedin, Award } from 'lucide-react';
import { PerceptionScene } from './components/PerceptionScene';
import { ProjectArtifact } from './components/ProjectArtifact';
import { copy, profile, projects, type Locale } from './data/portfolio';
import { Brain, ScanEye, Layers, ChartColumn, MessageCircle, Code, Cpu, Terminal } from 'lucide-react';

const domains = [
  [Brain, 'Deep Learning', 'Học sâu', 'PyTorch · CNN · Transformers · Transfer learning'],
  [ScanEye, 'Computer Vision', 'Thị giác máy tính', 'OpenCV · Detection · Segmentation · Tracking'],
  [Layers, 'Vision-Language Models', 'Mô hình thị giác–ngôn ngữ', 'CLIP · Visual grounding · VQA'],
  [ChartColumn, 'Machine Learning', 'Học máy', 'Scikit-learn · Supervised learning · Model evaluation'],
  [MessageCircle, 'NLP & LLM', 'Xử lý ngôn ngữ', 'Tokenization · RAG · Attention'],
  [Code, 'Programming', 'Lập trình', 'Python · C · TypeScript'],
  [Cpu, 'Engineering', 'Kỹ thuật hệ thống', 'STM32 · Z3 · ILP · FSM'],
  [Terminal, 'Developer Tools', 'Công cụ phát triển', 'Git · GitHub · Linux · VS Code'],
] as const;

function readLocale(): Locale {
  try { return localStorage.getItem('portfolio-locale') === 'vi' ? 'vi' : 'en'; } catch { return 'en'; }
}

export function App() {
  const [locale, setLocale] = useState<Locale>(readLocale);
  const t = copy[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    try { localStorage.setItem('portfolio-locale', locale); } catch { /* Language still works without storage. */ }
  }, [locale]);

  return (
    <>
      <a className="skip-link" href="#main-content">{t.skip}</a>
      <header className="site-header">
        <a className="wordmark" href="#top"><span>LVNH</span><strong>{profile.name}</strong></a>
        <nav aria-label={t.navLabel}>{t.nav.map((item, index) => <a key={item} href={`#${['projects', 'focus', 'education', 'contact'][index]}`}>{item}</a>)}</nav>
        <button className="language-button" type="button" aria-label={`${locale === "en" ? "VI" : "EN"} — ${t.switchLabel}`} onClick={() => setLocale(locale === 'en' ? 'vi' : 'en')}><b>{locale === 'en' ? 'VI' : 'EN'}</b></button>
      </header>

      <main id="main-content">
        <section className="hero page" id="top">
          <div className="hero-copy">
            <p className="availability"><i />{t.availability}</p>
            <p className="kicker">{t.kicker}</p>
            <h1>{locale === 'en' ? "Hi, I’m " : 'Xin chào, mình là '}{profile.name}.</h1>
            <p className="target-role">{locale === 'en' ? 'Aspiring AI Engineer' : 'Định hướng kỹ sư AI'}</p>
            <p className="intro">{locale === 'en' ? 'Deep Learning · Computer Vision · Vision-Language Models' : 'Học sâu · Thị giác máy tính · Mô hình thị giác–ngôn ngữ'}</p>
            <p>{locale === 'en' ? 'Building intelligent systems that perceive, understand, and interact with the physical world.' : 'Xây dựng hệ thống thông minh có thể cảm nhận, hiểu và tương tác với thế giới vật lý.'}</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">{t.projectsCta}<ArrowDown aria-hidden="true" /></a>
              <a className="button secondary" href={`${import.meta.env.BASE_URL}resume.pdf`} download>{t.cvCta}<Download aria-hidden="true" /></a>
              <a className="button secondary" href={profile.github}>GitHub<ArrowUpRight aria-hidden="true" /></a>
            </div>
            <dl className="quick-facts"><div><dt>{t.facts[0]}</dt><dd>DL · CV · VLM</dd></div><div><dt>{t.facts[1]}</dt><dd>Ho Chi Minh City</dd></div><div><dt>{t.facts[2]}</dt><dd>HCMUT · 3.4/4.0</dd></div></dl>
          </div>
          <PerceptionScene />
        </section>

        <section className="page bio">
          <h2>{locale === 'en' ? 'About me' : 'Về tôi'}</h2>
          <p>{t.intro}</p>
          <h3>{locale === 'en' ? 'Research interests' : 'Hướng nghiên cứu'}</h3>
          <p>{locale === 'en' ? 'I want to study how robots ground language in what their cameras see, then use that understanding to choose an action.' : 'Tôi muốn nghiên cứu cách robot liên kết ngôn ngữ với hình ảnh từ camera để lựa chọn hành động.'}</p>
        </section>
        <section className="section page" id="projects">
          <header className="section-heading"><div><p>{locale === 'en' ? 'Planned studies' : 'Đề tài dự kiến'}</p><h2>{locale === 'en' ? 'Featured AI Projects' : 'Dự án AI tiêu biểu'}</h2></div><p>{locale === 'en' ? 'Future project ideas · Planned, with implementation yet to begin.' : 'Ý tưởng dự án tương lai · Dự kiến triển khai.'}</p></header>
          <ul className="planned-list">{[
            ['Real-time Object Detection & Tracking','Phát hiện và theo dõi vật thể','YOLO · PyTorch · OpenCV · ByteTrack'],
            ['Vision-Language Visual Grounding','Định vị vật thể theo mô tả','CLIP · Transformers · Hugging Face'],
            ['RGB-D Robot Perception','Thị giác robot RGB-D','OpenCV · Open3D · RGB-D'],
          ].map(([en,vi,stack]) => <li key={en}><strong>{locale === 'en' ? en : vi}</strong><span>{stack}</span></li>)}</ul>
          <header className="section-heading"><div><p>{projects.length} {locale === 'en' ? 'completed team projects' : 'dự án nhóm đã hoàn thành'}</p><h2>{locale === 'en' ? 'Engineering Project Archive' : 'Kho dự án kỹ thuật'}</h2></div></header>
          <div className="project-list">
            {[...projects].sort((a, b) => Number(b.featured) - Number(a.featured)).map((project, index) => (
              <article className="project" key={project.id}>
                <div className="project-index">0{index + 1}</div>
                <ProjectArtifact type={project.visual} locale={locale} />
                <div className="project-body">
                  <p className="project-category">{project.category[locale]}</p>
                  <h3>{project.title}</h3>
                  <dl className="project-details">
                    <div><dt>{t.problem}</dt><dd>{project.problem[locale]}</dd></div>
                    <div><dt>{t.contribution}</dt><dd>{project.contribution[locale]}</dd></div>
                    <div><dt>{t.outcome}</dt><dd>{project.outcome[locale]}</dd></div>
                  </dl>
                  <ul className="stack" aria-label="Technologies">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
                  <a className="source-link" href={project.href} target="_blank" rel="noreferrer">{t.source}<ArrowUpRight aria-hidden="true" /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section page" id="focus">
          <header className="section-heading"><div><p>{locale === 'en' ? 'Technical capabilities' : 'Năng lực kỹ thuật'}</p><h2>{locale === 'en' ? 'Technical Skills' : 'Kỹ năng kỹ thuật'}</h2></div></header>
          <div className="domain-grid">{domains.map(([Icon,en,vi,items],i) => <article key={en}><Icon aria-hidden="true"/><h3>{locale === 'en' ? en : vi}</h3><p>{items}</p><small>{i < 5 ? (locale === 'en' ? 'Currently learning' : 'Đang học') : (locale === 'en' ? 'Applied' : 'Đã áp dụng')}</small></article>)}</div>
        </section>

        <section className="section page education" id="education">
          <header className="section-heading"><div><p>{t.academicFoundation}</p><h2>{t.education}</h2></div></header>
          <div className="education-grid"><div className="university-identity"><img src={`${import.meta.env.BASE_URL}hcmut-logo.png`} alt="HCMUT" width="80" height="81" loading="lazy" /><div><p>2024 — 2028</p><h3>Ho Chi Minh City University of Technology</h3><span>{t.degree}<br />{t.standing}</span></div></div><dl><div><dt>GPA</dt><dd>3.4 / 4.0</dd></div><div><dt>{locale === 'en' ? 'Scholarships' : 'Học bổng'}</dt><dd>2</dd></div><div><dt>IELTS</dt><dd>6.0</dd></div></dl></div>
          <div className="bio"><h3>{locale === 'en' ? 'Relevant coursework' : 'Học phần liên quan'}</h3>
          <p>{locale === 'en' ? 'Linear Algebra · Mathematical Modeling · Probability and Statistics · Computer Architecture' : 'Đại số tuyến tính · Mô hình hóa toán học · Xác suất thống kê · Kiến trúc máy tính'}</p>
          <p>{locale === 'en' ? 'Upcoming course · Machine Learning' : 'Học phần dự kiến · Học máy'}</p></div>
        </section>
        <section className="page bio awards" id="awards"><h2>{locale === 'en' ? 'Honors & Awards' : 'Thành tích và học bổng'}</h2><div className="award-list">{['242', '243'].map(semester => <article key={semester}><Award aria-hidden="true" /><div><h3>{t.scholarship} — {locale === 'en' ? 'Type 3' : 'Loại 3'}</h3><p>{locale === 'en' ? 'Semester' : 'Học kỳ'} {semester}</p></div></article>)}</div>
        </section>
      </main>

      <footer className="footer page" id="contact">
        <div className="contact-copy"><p>{t.footerAvailability}</p><h2>{t.contact}</h2><span>{t.contactLead}</span></div>
        <div className="contact-cards">
          <a href={`mailto:${profile.email}`}><Mail aria-hidden="true" /><h3>Email</h3><span>{profile.email}</span><ArrowUpRight aria-hidden="true" /></a>
          <a href={profile.github} target="_blank" rel="noreferrer"><Github aria-hidden="true" /><h3>GitHub</h3><span>{locale === 'en' ? 'Explore my repositories' : 'Khám phá mã nguồn của tôi'}</span><ArrowUpRight aria-hidden="true" /></a>
          <div><Linkedin aria-hidden="true" /><h3>LinkedIn</h3><span>{locale === 'en' ? 'Profile link coming soon' : 'Sẽ bổ sung liên kết hồ sơ'}</span></div>
          <a href={`${import.meta.env.BASE_URL}resume.pdf`} download><Download aria-hidden="true" /><h3>Resume / CV</h3><span>{locale === 'en' ? 'Download my resume' : 'Tải hồ sơ của tôi'}</span></a>
          <a href="tel:+84906334777"><Phone aria-hidden="true" /><h3>{locale === 'en' ? 'Phone' : 'Điện thoại'}</h3><span>0906 334 777</span><ArrowUpRight aria-hidden="true" /></a>
          <div><MapPin aria-hidden="true" /><h3>{locale === 'en' ? 'Location' : 'Địa điểm'}</h3><span>{profile.location}</span></div>
        </div>        <div className="footer-note"><span>© 2026 {profile.name}</span><a href="#top">{t.back}<ArrowUpRight aria-hidden="true" /></a></div>
      </footer>
    </>
  );
}

export default App;
