import { useState } from 'react';
import { Award, BookOpen, Briefcase, GraduationCap, ShieldCheck } from 'lucide-react';
import {
  ACHIEVEMENTS_DATA,
  CERTIFICATIONS_DATA,
  EXPERIENCE_DATA,
  SITE_CONFIG,
} from '../data/portfolioData';
import './ExperienceEducationSection.css';

type CertFilter = 'all' | 'enrolled' | 'pending' | 'preparation';

export function ExperienceEducationSection() {
  const [certFilter, setCertFilter] = useState<CertFilter>('all');

  const visibleCerts =
    certFilter === 'all'
      ? CERTIFICATIONS_DATA
      : CERTIFICATIONS_DATA.filter((c) => c.statusKey === certFilter);

  return (
    <>
      {/* SECTION 05 — EXPERIENCE */}
      <section id="experience" className="section">
        <div className="container">
          <div className="section-header reveal-up">
            <span className="section-eyebrow">05 / Experience</span>
            <h2 className="section-title">
              Applied <em>internship</em> experience.
            </h2>
          </div>

          {EXPERIENCE_DATA.map((exp) => (
            <article className="panel exp-card reveal-up" key={exp.id}>
              <div className="exp-left">
                <div className="exp-icon-box">
                  <Briefcase size={18} />
                </div>
                <span className="exp-period">{exp.period}</span>
                <span className="exp-org">{exp.organization}</span>
              </div>

              <div className="exp-right">
                <div className="exp-header">
                  <h3 className="exp-role">{exp.role}</h3>
                  <span className="status-pill tone-active">Team Contribution</span>
                </div>
                <p className="exp-domain">{exp.domain}</p>
                <p className="exp-summary">{exp.summary}</p>

                <ul className="exp-list">
                  {exp.contributions.map((item, idx) => (
                    <li key={idx}>
                      <ShieldCheck size={14} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="exp-tags">
                  {exp.technologies.map((tech) => (
                    <span className="tech-tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <p className="exp-verify-note">{exp.verificationNote}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="divider-line" />

      {/* SECTION 06 — ACHIEVEMENTS & RECOGNITION */}
      <section id="achievements" className="section">
        <div className="container">
          <div className="section-header reveal-up">
            <span className="section-eyebrow">06 / Achievements &amp; Recognition</span>
            <h2 className="section-title">
              Honest record of <em>participation</em> &amp; growth.
            </h2>
            <p className="section-subtitle">
              Participation, enrolled programmes, and unverified records are explicitly
              distinguished — no fabricated awards, rankings, or titles.
            </p>
          </div>

          <div className="achievements-grid">
            {ACHIEVEMENTS_DATA.map((item) => (
              <article className="panel achievement-card reveal-up" key={item.id}>
                <div className="achievement-top">
                  <Award size={18} className="achievement-icon" />
                  <span className={`status-pill tone-${item.tone}`}>{item.status}</span>
                </div>
                <span className="achievement-type">{item.type}</span>
                <h3 className="achievement-title">{item.title}</h3>
                <p className="achievement-detail">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="divider-line" />

      {/* SECTION 07 & 08 — EDUCATION & CERTIFICATIONS */}
      <section id="education" className="section">
        <div className="container">
          <div className="edu-certs-grid">
            {/* Education Column */}
            <div className="edu-column reveal-up">
              <div className="section-header compact-header">
                <span className="section-eyebrow">07 / Education</span>
                <h2 className="section-title small-title">
                  Academic <em>foundation</em>.
                </h2>
              </div>

              <article className="panel edu-card">
                <div className="edu-card-top">
                  <GraduationCap size={22} className="edu-icon" />
                  <span className="status-pill tone-active">
                    {SITE_CONFIG.academicStatus}
                  </span>
                </div>

                <h3 className="edu-degree">{SITE_CONFIG.degree}</h3>
                <p className="edu-inst">{SITE_CONFIG.institution}</p>
                <p className="edu-loc">{SITE_CONFIG.location}</p>

                <div className="edu-cgpa-box">
                  <span className="edu-cgpa-label">Reported CGPA*</span>
                  <span className="edu-cgpa-val">{SITE_CONFIG.cgpa}</span>
                  <span className="edu-cgpa-scale">/ 10.00</span>
                </div>

                <p className="edu-note">* {SITE_CONFIG.cgpaNote}</p>
              </article>
            </div>

            {/* Certifications & Learning Column */}
            <div className="certs-column reveal-up">
              <div className="section-header compact-header">
                <span className="section-eyebrow">08 / Certifications &amp; Learning</span>
                <h2 className="section-title small-title">
                  Continuous <em>study</em>.
                </h2>
              </div>

              <div className="cert-filters" role="tablist" aria-label="Filter learning records">
                {(
                  [
                    ['all', 'All'],
                    ['enrolled', 'Enrolled'],
                    ['pending', 'Verify'],
                    ['preparation', 'Exam Prep'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={certFilter === key}
                    className={`filter-pill ${certFilter === key ? 'is-active' : ''}`}
                    onClick={() => setCertFilter(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="certs-list">
                {visibleCerts.map((cert) => (
                  <article className="panel cert-card" key={cert.id}>
                    <div className="cert-top">
                      <BookOpen size={15} className="cert-icon" />
                      <span
                        className={`status-pill tone-${
                          cert.statusKey === 'enrolled'
                            ? 'enrolled'
                            : cert.statusKey === 'preparation'
                            ? 'preparation'
                            : 'verify'
                        }`}
                      >
                        {cert.status}
                      </span>
                    </div>
                    <div className="cert-head">
                      <h4 className="cert-title">{cert.title}</h4>
                      <span className="cert-year">{cert.year}</span>
                    </div>
                    <span className="cert-issuer">{cert.issuer}</span>
                    <p className="cert-desc">{cert.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
