import { ArrowUpRight, Github, Layers } from 'lucide-react';
import {
  PROJECTS_DATA,
  SITE_CONFIG,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectSchematic } from '../components/ProjectSchematic';
import { soundEngine } from '../utils/soundEngine';
import './ProjectsSection.css';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const featured = PROJECTS_DATA.filter((p) => p.featured);
  const archive = PROJECTS_DATA.filter((p) => !p.featured);

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-header reveal-up">
          <span className="section-eyebrow">04 / Featured Projects</span>
          <h2 className="section-title">
            Selected <em>engineering</em> works.
          </h2>
          <p className="section-subtitle">
            Systems spanning wearable embedded hardware, security-aware full-stack web
            engineering, and multi-modal lunar computer vision research. Each card opens an
            interactive architectural case study. Note: public repositories on{' '}
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-crimson-link"
            >
              github.com/{SITE_CONFIG.githubHandle}
            </a>{' '}
            are currently empty (0 public repos), so schematics are conceptual architecture
            overviews rather than fabricated screenshots.
          </p>
        </div>

        {/* Featured Editorial Case Studies */}
        <div className="featured-projects-list">
          {featured.map((project, idx) => (
            <article
              key={project.id}
              className={`panel project-feature-card reveal-up ${
                idx % 2 === 1 ? 'is-reversed' : ''
              }`}
              data-cursor="OPEN"
              onClick={() => {
                soundEngine.playTick(540);
                onSelectProject(project);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              aria-label={`Open case study for ${project.title}`}
            >
              <div className="project-visual-pane">
                <div className="project-visual-badge">
                  <span>{project.index}</span>
                  <span>{project.category}</span>
                </div>
                <ProjectSchematic type={project.schematicType} />
              </div>

              <div className="project-info-pane">
                <div className="project-meta-row">
                  <span className={`status-pill tone-${project.statusTone}`}>
                    {project.status}
                  </span>
                  <span className="project-year">{project.year}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-desc">{project.shortDescription}</p>

                <div className="project-highlights-grid">
                  {project.highlights.map((h) => (
                    <div className="project-hl" key={h.label}>
                      <span className="project-hl-label">{h.label}</span>
                      <span className="project-hl-val">{h.value}</span>
                    </div>
                  ))}
                </div>

                <div className="project-tech-row">
                  {project.technologies.slice(0, 5).map((t) => (
                    <span className="tech-tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-action-row">
                  <span className="project-open-link">
                    <Layers size={14} />
                    <span>Inspect Architecture &amp; Case Study</span>
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Additional Owner-Referenced Projects */}
        <div className="archive-block reveal-up">
          <div className="archive-header">
            <span className="archive-label">ADDITIONAL ARCHIVE // VERIFICATION PENDING</span>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="archive-gh-link"
            >
              <Github size={14} />
              <span>Visit GitHub Profile</span>
              <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="archive-grid">
            {archive.map((proj) => (
              <article
                key={proj.id}
                className="panel archive-card"
                data-cursor="VIEW"
                role="button"
                tabIndex={0}
                onClick={() => {
                  soundEngine.playTick(480);
                  onSelectProject(proj);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(proj);
                  }
                }}
              >
                <div className="archive-card-top">
                  <span className="archive-idx">{proj.index}</span>
                  <span className={`status-pill tone-${proj.statusTone}`}>
                    {proj.status}
                  </span>
                </div>
                <h4 className="archive-title">{proj.title}</h4>
                <p className="archive-desc">{proj.shortDescription}</p>
                <div className="archive-foot">
                  <span>{proj.technologies.join(' · ')}</span>
                  <ArrowUpRight size={14} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
