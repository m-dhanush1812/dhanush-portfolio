import { useState } from 'react';
import { BEYOND_CODE_ITEMS, JOURNEY_DATA } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';
import './JourneyBeyondSection.css';

export function JourneyBeyondSection() {
  const [activeId, setActiveId] = useState(JOURNEY_DATA[JOURNEY_DATA.length - 1].id);

  return (
    <>
      {/* SECTION 09 — MY JOURNEY */}
      <section id="journey" className="section">
        <div className="container">
          <div className="section-header reveal-up">
            <span className="section-eyebrow">09 / My Journey</span>
            <h2 className="section-title">
              Milestones along the <em>curve</em>.
            </h2>
            <p className="section-subtitle">
              An evolving engineering path — select any milestone to expand its context.
              Exact historical dates not verified from LinkedIn are left qualitative rather
              than invented.
            </p>
          </div>

          <div className="timeline-track reveal-up">
            <div className="timeline-spine" aria-hidden="true" />
            {JOURNEY_DATA.map((item) => {
              const isOpen = activeId === item.id;
              return (
                <article
                  key={item.id}
                  className={`timeline-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="timeline-trigger"
                    aria-expanded={isOpen}
                    onClick={() => {
                      soundEngine.playTick(490);
                      setActiveId(item.id);
                    }}
                  >
                    <span className="timeline-node" aria-hidden="true" />
                    <div className="timeline-meta">
                      <span className="timeline-step">{item.step}</span>
                      <span className="timeline-period">{item.period}</span>
                      <span className="timeline-cat">{item.category}</span>
                    </div>
                    <h3 className="timeline-title">{item.title}</h3>
                    <p className="timeline-desc">{item.description}</p>
                    {isOpen && <p className="timeline-detail">{item.detail}</p>}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <div className="divider-line" />

      {/* SECTION 10 — BEYOND THE CODE */}
      <section id="beyond" className="section">
        <div className="container">
          <div className="section-header reveal-up">
            <span className="section-eyebrow">10 / Beyond The Code</span>
            <h2 className="section-title">
              Principles behind the <em>craft</em>.
            </h2>
          </div>

          <div className="beyond-grid reveal-up">
            {BEYOND_CODE_ITEMS.map((item, idx) => (
              <div className="beyond-item" key={item.label}>
                <span className="beyond-idx">0{idx + 1}</span>
                <h3 className="beyond-label">{item.label}</h3>
                <p className="beyond-text">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
