import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import type { Certificate, Copy, Locale } from '../data/portfolio';

/**
 * Certificates section on the home page. Entries come from `certificates` in data/portfolio.ts;
 * template entries (sample: true) are never rendered. Guide: docs/content-guide/certificates.md.
 */
export function CertificatesSection({ items, locale, t }: { items: readonly Certificate[]; locale: Locale; t: Copy }) {
  const shown = items.filter(cert => !cert.sample);
  return (
    <section className="section page certificates" id="certificates" aria-labelledby="certificates-title">
      <header className="section-heading">
        <p className="label">{t.certKicker}</p>
        <h2 id="certificates-title">{t.certTitle}</h2>
        <p className="section-lead">{t.certLead}</p>
      </header>
      {shown.length === 0 ? (
        <div className="panel cert-empty">
          <span className="cert-empty-icon" aria-hidden="true"><BadgeCheck /></span>
          <div>
            <p className="cert-empty-title">{t.certEmpty}</p>
            <p className="muted small">{t.certEmptyNote}</p>
          </div>
        </div>
      ) : (
        <ul className="cert-grid">
          {shown.map(cert => (
            <li key={cert.id} className="panel cert-card">
              {cert.image && <img src={import.meta.env.BASE_URL + cert.image} alt="" loading="lazy" />}
              <p className="label">{cert.platform} · {t.certType[cert.type]}</p>
              <h3>{cert.title[locale]}</h3>
              <p className="muted">{cert.issuer}{cert.instructor ? ` · ${cert.instructor}` : ''}</p>
              <p className="mono muted">{t.certIssued} {cert.date}{cert.credentialId ? ` · ID ${cert.credentialId}` : ''}</p>
              {cert.courses && cert.courses.length > 0 && (
                <details className="cert-courses">
                  <summary>{t.certCourses} ({cert.courses.length})</summary>
                  <ol>{cert.courses.map(course => <li key={course}>{course}</li>)}</ol>
                </details>
              )}
              <ul className="stack" aria-label="Skills">{cert.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
              {cert.credentialUrl && (
                <a className="text-link" href={cert.credentialUrl} target="_blank" rel="noopener noreferrer">
                  {t.certView}<ArrowUpRight aria-hidden="true" /><span className="sr-only"> ({t.newTab})</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
