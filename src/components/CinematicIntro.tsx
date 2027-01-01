import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Volume2, VolumeX, ArrowRight } from 'lucide-react';
import portraitImg from '../assets/dhanush-portrait.jpg';
import { SITE_CONFIG } from '../data/portfolioData';
import { prefersReducedMotion } from '../utils/motion';
import { soundEngine } from '../utils/soundEngine';
import './CinematicIntro.css';

interface CinematicIntroProps {
  onComplete: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function CinematicIntro({
  onComplete,
  soundEnabled,
  onToggleSound,
}: CinematicIntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [counter, setCounter] = useState(0);
  const exitingRef = useRef(false);

  const finishIntro = () => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    soundEngine.playTick(540);

    if (!rootRef.current || prefersReducedMotion()) {
      onComplete();
      return;
    }

    gsap.to(rootRef.current, {
      opacity: 0,
      scale: 1.03,
      duration: 0.72,
      ease: 'power3.inOut',
      onComplete,
    });
  };

  useEffect(() => {
    if (prefersReducedMotion()) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const obj = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          finishIntro();
        },
      });

      tl.to(obj, {
        val: 100,
        duration: 1.4,
        ease: 'power2.inOut',
        onUpdate: () => {
          setCounter(Math.round(obj.val));
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${obj.val / 100})`;
          }
        },
      })
        .fromTo(
          '.intro-portrait-ghost',
          { opacity: 0, scale: 1.08, filter: 'brightness(0.25) contrast(1.35)' },
          {
            opacity: 0.48,
            scale: 1,
            filter: 'brightness(0.76) contrast(1.22)',
            duration: 0.85,
            ease: 'power3.out',
          },
          0.18
        )
        .fromTo(
          '.intro-name-char',
          { yPercent: 112, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.036,
            ease: 'power4.out',
          },
          0.35
        )
        .fromTo(
          '.intro-tagline',
          { opacity: 0, y: 16, letterSpacing: '0.38em' },
          { opacity: 1, y: 0, letterSpacing: '0.24em', duration: 0.6, ease: 'power3.out' },
          0.95
        )
        .fromTo(
          '.intro-role',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
          1.3
        )
        .to({}, { duration: 1.05 });
    }, rootRef);

    // Failsafe timer in case requestAnimationFrame is throttled (e.g. background tab / low-power mode)
    const safetyTimer = window.setTimeout(() => {
      finishIntro();
    }, 4500);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        finishIntro();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.clearTimeout(safetyTimer);
      ctx.revert();
      window.removeEventListener('keydown', handleKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const nameWords = SITE_CONFIG.fullName.split(' ');

  return (
    <div
      className="intro-overlay"
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Cinematic portfolio introduction"
    >
      <div className="intro-portrait-ghost" aria-hidden="true">
        <img src={portraitImg} alt="" />
      </div>

      <div className="intro-radial" aria-hidden="true" />

      <div className="intro-hud-top">
        <span className="intro-meta">
          <span className="intro-pulse" />
          THE RED DIMENSION // {String(counter).padStart(2, '0')}%
        </span>

        <div className="intro-controls">
          <button
            type="button"
            className="intro-sound-btn"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute ambient sound' : 'Enable ambient sound'}
          >
            {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span>{soundEnabled ? 'SOUND ON' : 'SOUND OFF'}</span>
          </button>
          <button type="button" className="intro-skip-btn" onClick={finishIntro}>
            <span>SKIP INTRO</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      <div className="intro-center">
        <div className="intro-eyebrow">DIGITAL IDENTITY</div>
        <h1 className="intro-name" aria-label={SITE_CONFIG.fullName}>
          {nameWords.map((word, wIdx) => (
            <span className="intro-word" key={`${word}-${wIdx}`}>
              {word.split('').map((char, cIdx) => (
                <span className="intro-name-mask" key={`${char}-${wIdx}-${cIdx}`}>
                  <span className="intro-name-char">{char}</span>
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className="intro-tagline">{SITE_CONFIG.tagline}</p>
        <div className="intro-role">
          SOFTWARE ENGINEER <span>·</span> AI/ML <span>·</span> TECHNOLOGY INNOVATOR
        </div>
      </div>

      <div className="intro-progress-wrap" aria-hidden="true">
        <div className="intro-progress-track">
          <span className="intro-progress-fill" ref={progressRef} />
        </div>
        <span className="intro-hint">PRESS ESC OR CLICK SKIP TO ENTER IMMEDIATELY</span>
      </div>
    </div>
  );
}
