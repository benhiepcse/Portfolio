import { ArrowLeft, ArrowUpRight, BadgeCheck } from 'lucide-react';
import type { Certificate, Copy, Locale } from '../data/portfolio';

/** Separate page at #/certificates. Certificates are declared in data/portfolio.ts (`certificates`). */
export function CertificatesPage({ items, locale, t }: { items: readonly Certificate[]; locale: Locale; t: Copy }) {
  return (
    <section className="section page certificates" id="certificates" aria-labelledby="certificates-title">
      <a className="text-link cert-back" href="#top"><ArrowLeft aria-hidden="true" />{t.certBack}</a>
      <header className="section-heading">
        <p className="label">{t.certKicker}</p>
        <h1 id="certificates-title" className="page-title">{t.certTitle}</h1>
        <p className="section-lead">{t.certLead}</p>
      </header>
      {items.length === 0 ? (
        <div className="panel cert-empty">
          <span className="cert-empty-icon" aria-hidden="true"><BadgeCheck /></span>
          <div>
            <p className="cert-empty-title">{t.certEmpty}</p>
            <p className="muted small">{t.certEmptyNote}</p>
          </div>
        </div>
      ) : (
        <ul className="cert-grid">
          {items.map(cert => (
            <li key={cert.id} className="panel cert-card">
              {cert.image && <img src={import.meta.env.BASE_URL + cert.image} alt="" loading="lazy" />}
              <h2>{cert.title[locale]}</h2>
              <p className="muted">{cert.issuer}</p>
              <p className="mono muted">{t.certIssued} {cert.date}</p>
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
