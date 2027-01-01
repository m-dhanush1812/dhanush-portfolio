import { useEffect, useState } from 'react';
import { Menu, X, Volume2, VolumeX } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { scrollToSection } from '../utils/motion';
import { soundEngine } from '../utils/soundEngine';
import './Navbar.css';

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ soundEnabled, onToggleSound }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('home');
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNav = (id: string) => {
    soundEngine.playTick(480);
    setDrawerOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div
          className="nav-progress-bar"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />

        <div className="nav-inner">
          <a
            href="#home"
            className="nav-brand"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
            aria-label="DHANUSH M — Home"
          >
            <span className="nav-mark">{SITE_CONFIG.shortMark}</span>
            <span className="nav-name">{SITE_CONFIG.fullName}</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeId === item.id ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-sound-btn"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute ambient sound' : 'Enable ambient sound'}
              title={soundEnabled ? 'Mute ambient sound' : 'Enable ambient sound'}
            >
              {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
              <span className="nav-sound-label">{soundEnabled ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              className="nav-menu-toggle"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {drawerOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer */}
      <div
        className={`mobile-drawer ${drawerOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal={drawerOpen}
        aria-label="Mobile navigation"
        aria-hidden={!drawerOpen}
      >
        <div className="mobile-drawer-links">
          {NAV_ITEMS.map((item, idx) => (
            <button
              type="button"
              key={item.id}
              className={`mobile-drawer-link ${activeId === item.id ? 'is-active' : ''}`}
              onClick={() => handleNav(item.id)}
              tabIndex={drawerOpen ? 0 : -1}
            >
              <span className="mobile-drawer-idx">0{idx + 1}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
        <div className="mobile-drawer-foot">
          <span>{SITE_CONFIG.tagline}</span>
        </div>
      </div>
    </>
  );
}
