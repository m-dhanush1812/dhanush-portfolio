import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import portraitImg from '../assets/dhanush-portrait.jpg';
import { SITE_CONFIG } from '../data/portfolioData';
import { MagneticWrap } from '../components/MagneticButton';
import { isTouchDevice, prefersReducedMotion, scrollToSection } from '../utils/motion';
import { soundEngine } from '../utils/soundEngine';
import './HeroSection.css';

interface HeroSectionProps {
  ready: boolean;
}

export function HeroSection({ ready }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready || !sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 18,
        duration: 0.65,
        stagger: 0.055,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.hero-portrait-frame', {
        scale: 1.035,
        y: 14,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  useEffect(() => {
    if (isTouchDevice() || prefersReducedMotion()) return;
    const onMove = (e: PointerEvent) => {
      if (!portraitWrapRef.current) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      portraitWrapRef.current.style.transform = `perspective(1100px) rotateY(${
        nx * 3.8
      }deg) rotateX(${-ny * 2.8}deg) translate3d(${nx * 8}px, ${ny * 6}px, 0)`;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <section id="home" className="hero-section" ref={sectionRef}>
      <div className="container hero-grid">
        {/* Left: Editorial Identity & Positioning */}
        <div className="hero-copy">
          <div className="hero-status hero-stagger">
            <span className="hero-status-dot" />
            <span>
              {SITE_CONFIG.academicStatus.toUpperCase()} · TCE MADURAI
            </span>
          </div>

          <h1 className="hero-title hero-stagger">
            <span className="hero-first">DHANUSH</span>
            <span className="hero-last">
              M<span className="hero-period">.</span>
            </span>
          </h1>

          <p className="hero-tagline hero-stagger">{SITE_CONFIG.tagline}</p>

          <div className="hero-roles hero-stagger" aria-label="Professional positioning">
            {SITE_CONFIG.positioning.map((role, idx) => (
              <span key={role}>
                {role}
                {idx < SITE_CONFIG.positioning.length - 1 && (
                  <span className="hero-role-sep"> / </span>
                )}
              </span>
            ))}
          </div>

          <p className="hero-lead hero-stagger">
            B.E. Computer Science &amp; Engineering undergraduate focused on building
            practical software, exploring AI/ML &amp; computer vision, and engineering
            real-world solutions with discipline and curiosity.
          </p>

          <div className="hero-ctas hero-stagger">
            <MagneticWrap>
              <button
                type="button"
                className="btn-primary"
                data-cursor="EXPLORE"
                onClick={() => {
                  soundEngine.playTick(520);
                  scrollToSection('projects');
                }}
              >
                <span>Explore Projects</span>
                <ArrowDownRight size={15} />
              </button>
            </MagneticWrap>

            {SITE_CONFIG.resumeUrl && (
              <MagneticWrap>
                <a
                  href={SITE_CONFIG.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                  data-cursor="PDF"
                >
                  <Download size={14} />
                  <span>Download Resume</span>
                </a>
              </MagneticWrap>
            )}

            <MagneticWrap>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                data-cursor="LINKEDIN"
              >
                <Linkedin size={14} />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} />
              </a>
            </MagneticWrap>

            <MagneticWrap>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                data-cursor="GITHUB"
              >
                <Github size={14} />
                <span>GitHub</span>
                <ArrowUpRight size={13} />
              </a>
            </MagneticWrap>
          </div>
        </div>

        {/* Right: Seamlessly Integrated Portrait */}
        <div className="hero-portrait-col">
          <div className="hero-portrait-frame" ref={portraitWrapRef}>
            <div className="hero-rim-aura" aria-hidden="true" />
            <div className="hero-orbital-arc" aria-hidden="true" />
            <img
              src={portraitImg}
              alt="Portrait of Dhanush M wearing a black formal blazer and black shirt with crimson rim lighting against a pure black background"
              className="hero-portrait-img"
              loading="eager"
              decoding="async"
            />
            <div className="hero-portrait-caption">
              <span className="hero-caption-label">IDENTITY // 01</span>
              <span className="hero-caption-coords">{SITE_CONFIG.coordinates}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Invitation HUD */}
      <div className="container hero-bottom-hud">
        <button
          type="button"
          className="hero-scroll-btn"
          onClick={() => scrollToSection('about')}
          aria-label="Scroll to About section"
        >
          <span className="hero-scroll-line" />
          <span>SCROLL TO EXPLORE</span>
        </button>

        <div className="hero-hud-meta">
          <span>B.E. CSE · 2ND YEAR</span>
          <span className="hero-hud-dot" />
          <span>CGPA {SITE_CONFIG.cgpa}*</span>
        </div>
      </div>
    </section>
  );
}
