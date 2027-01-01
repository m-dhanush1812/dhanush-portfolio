import { ABOUT_CONTENT, SITE_CONFIG } from '../data/portfolioData';
import './AboutSection.css';

export function AboutSection() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="section-header reveal-up">
          <span className="section-eyebrow">02 / About Me</span>
          <h2 className="section-title">
            Driven by <em>curiosity</em>, grounded in engineering.
          </h2>
        </div>

        <div className="about-layout">
          <div className="about-narrative reveal-up">
            <h3 className="about-lead">{ABOUT_CONTENT.headline}</h3>
            <div className="about-paragraphs">
              {ABOUT_CONTENT.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="about-facts">
              <div className="about-fact">
                <span className="about-fact-label">Institution</span>
                <span className="about-fact-value">TCE, Madurai</span>
              </div>
              <div className="about-fact">
                <span className="about-fact-label">Programme</span>
                <span className="about-fact-value">B.E. CSE (2nd Year)</span>
              </div>
              <div className="about-fact">
                <span className="about-fact-label">Reported CGPA*</span>
                <span className="about-fact-value accent">{SITE_CONFIG.cgpa}</span>
              </div>
              <div className="about-fact">
                <span className="about-fact-label">Long-Term Focus</span>
                <span className="about-fact-value">Software &amp; AI/ML</span>
              </div>
            </div>
            <p className="about-footnote">
              * {SITE_CONFIG.cgpaNote}
            </p>
          </div>

          <div className="about-qualities">
            {ABOUT_CONTENT.qualities.map((q) => (
              <article className="panel quality-card reveal-up" key={q.index}>
                <span className="quality-index">{q.index}</span>
                <div>
                  <h4 className="quality-title">{q.title}</h4>
                  <p className="quality-desc">{q.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
