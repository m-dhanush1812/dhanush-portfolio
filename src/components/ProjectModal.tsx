import { useEffect, useState } from 'react';
import { ArrowUpRight, Github, Info, X } from 'lucide-react';
import { SITE_CONFIG, type ProjectItem } from '../data/portfolioData';
import { ProjectSchematic } from './ProjectSchematic';
import './ProjectModal.css';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeLayerId, setActiveLayerId] = useState<string>('');

  useEffect(() => {
    if (!project) return;
    setActiveLayerId(project.architecture[0]?.id || '');
    document.body.classList.add('modal-open');

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeLayer =
    project.architecture.find((l) => l.id === activeLayerId) || project.architecture[0];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div className="modal-surface" onClick={(e) => e.stopPropagation()}>
        {/* Top bar */}
        <div className="modal-topbar">
          <div className="modal-topbar-meta">
            <span className="modal-idx">CASE STUDY // {project.index}</span>
            <span className={`status-pill tone-${project.statusTone}`}>
              {project.status}
            </span>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project case study"
          >
            <X size={18} />
            <span>ESC</span>
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          <header className="modal-hero">
            <span className="modal-category">{project.category}</span>
            <h2 id="case-study-title" className="modal-title">
              {project.title}
            </h2>
            <p className="modal-subtitle">{project.subtitle}</p>
          </header>

          <div className="modal-schematic-box">
            <ProjectSchematic type={project.schematicType} />
          </div>

          <div className="modal-grid">
            <div className="modal-section">
              <span className="modal-label">Problem Statement</span>
              <p>{project.problemStatement}</p>
            </div>
            <div className="modal-section">
              <span className="modal-label">Proposed Solution</span>
              <p>{project.solution}</p>
            </div>
          </div>

          <div className="modal-section highlight-box">
            <span className="modal-label">Owner&apos;s Contribution &amp; Scope</span>
            <p>{project.contribution}</p>
          </div>

          {/* Interactive Architecture Layers */}
          <div className="modal-arch-block">
            <span className="modal-label">Interactive System Architecture</span>
            <div className="modal-arch-tabs" role="tablist">
              {project.architecture.map((layer) => (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  aria-selected={activeLayer?.id === layer.id}
                  className={`arch-tab ${activeLayer?.id === layer.id ? 'is-active' : ''}`}
                  onClick={() => setActiveLayerId(layer.id)}
                >
                  {layer.label}
                </button>
              ))}
            </div>
            {activeLayer && (
              <div className="modal-arch-detail">
                <h4>{activeLayer.subtitle}</h4>
                <p>{activeLayer.details}</p>
                <div className="modal-arch-tags">
                  {activeLayer.tags.map((t) => (
                    <span className="tech-tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Technologies */}
          <div className="modal-section">
            <span className="modal-label">Technologies &amp; Concepts</span>
            <div className="modal-tech-list">
              {project.technologies.map((tech) => (
                <span className="tech-tag" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Evidence Transparency Notice */}
          <div className="modal-evidence-note">
            <Info size={16} />
            <p>{project.evidenceNote}</p>
          </div>

          {/* Links */}
          <div className="modal-actions">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Github size={15} />
                <span>View Source Repository</span>
                <ArrowUpRight size={14} />
              </a>
            ) : (
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <Github size={15} />
                <span>GitHub Profile (Repo Not Public Yet)</span>
                <ArrowUpRight size={14} />
              </a>
            )}

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>Open Live Demo</span>
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
