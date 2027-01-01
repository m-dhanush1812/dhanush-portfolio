import { useState, type FormEvent } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  RotateCcw,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { MagneticWrap } from '../components/MagneticButton';
import { scrollToSection } from '../utils/motion';
import { soundEngine } from '../utils/soundEngine';
import './ContactFooterSection.css';

interface ContactFooterSectionProps {
  onReplayIntro: () => void;
}

interface FormState {
  name: string;
  email: string;
  message: string;
}

export function ContactFooterSection({ onReplayIntro }: ContactFooterSectionProps) {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [error, setError] = useState<string>('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'fallback'>('idle');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete your name, email, and message before submitting.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    // If a genuine Formspree endpoint is configured via env, submit directly
    if (SITE_CONFIG.formspreeEndpoint) {
      setStatus('submitting');
      try {
        const res = await fetch(SITE_CONFIG.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (res.ok) {
          setStatus('sent');
          setForm({ name: '', email: '', message: '' });
          return;
        }
        setStatus('fallback');
      } catch {
        setStatus('fallback');
      }
      return;
    }

    // Honest local / pre-deployment behavior — never pretend a message was delivered
    setStatus('fallback');
  };

  const handleCopyMessage = async () => {
    const formatted = `Hi Dhanush,\n\nMy name is ${form.name || '[Your Name]'} (${
      form.email || '[Your Email]'
    }).\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      soundEngine.playTick(580);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section id="contact" className="section contact-section">
        <div className="container">
          <div className="contact-hero reveal-up">
            <span className="section-eyebrow">11 / Contact</span>
            <h2 className="contact-headline">
              HAVE AN IDEA
              <br />
              WORTH <em>BUILDING</em>?
            </h2>
            <p className="contact-lead">
              Let&apos;s connect and create something meaningful — open to software engineering
              collaborations, research conversations, hackathons, and internship opportunities.
            </p>
          </div>

          <div className="contact-grid reveal-up">
            {/* Direct Channels */}
            <div className="contact-channels panel">
              <span className="channels-label">Direct Channels</span>

              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-row"
              >
                <Linkedin size={18} />
                <div>
                  <span className="channel-name">LinkedIn</span>
                  <span className="channel-val">in/dhanush-m-cse-tce</span>
                </div>
                <ArrowUpRight size={16} />
              </a>

              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-row"
              >
                <Github size={18} />
                <div>
                  <span className="channel-name">GitHub</span>
                  <span className="channel-val">@{SITE_CONFIG.githubHandle}</span>
                </div>
                <ArrowUpRight size={16} />
              </a>

              {SITE_CONFIG.email ? (
                <a href={`mailto:${SITE_CONFIG.email}`} className="channel-row">
                  <Mail size={18} />
                  <div>
                    <span className="channel-name">Email</span>
                    <span className="channel-val">{SITE_CONFIG.email}</span>
                  </div>
                  <ArrowUpRight size={16} />
                </a>
              ) : (
                <div className="channel-row is-pending">
                  <Mail size={18} />
                  <div>
                    <span className="channel-name">Direct Email</span>
                    <span className="channel-val">
                      Not published yet — set VITE_CONTACT_EMAIL or update portfolioData.ts
                    </span>
                  </div>
                </div>
              )}

              {SITE_CONFIG.resumeUrl && (
                <a
                  href={SITE_CONFIG.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                  style={{ marginTop: '0.6rem' }}
                >
                  <Download size={14} />
                  <span>Download Resume</span>
                </a>
              )}

              <p className="channels-note">
                Location: {SITE_CONFIG.location}
              </p>
            </div>

            {/* Validated Contact Form (with Netlify Forms attributes + honest fallback) */}
            <form
              className="contact-form panel"
              name="contact"
              method="POST"
              data-netlify="true"
              onSubmit={handleSubmit}
              noValidate
            >
              <input type="hidden" name="form-name" value="contact" />

              <div className="form-row">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Ada Lovelace"
                  value={form.name}
                  onChange={(e) => {
                    setForm((s) => ({ ...s, name: e.target.value }));
                    if (status !== 'idle') setStatus('idle');
                  }}
                  required
                />
              </div>

              <div className="form-row">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@domain.com"
                  value={form.email}
                  onChange={(e) => {
                    setForm((s) => ({ ...s, email: e.target.value }));
                    if (status !== 'idle') setStatus('idle');
                  }}
                  required
                />
              </div>

              <div className="form-row">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Share the idea, opportunity, or collaboration you have in mind..."
                  value={form.message}
                  onChange={(e) => {
                    setForm((s) => ({ ...s, message: e.target.value }));
                    if (status !== 'idle') setStatus('idle');
                  }}
                  required
                />
              </div>

              {error && (
                <p className="form-feedback is-error" role="alert">
                  {error}
                </p>
              )}

              {status === 'sent' && (
                <p className="form-feedback is-success" role="status">
                  Message submitted successfully. Thank you for reaching out!
                </p>
              )}

              {status === 'fallback' && (
                <div className="form-fallback-box" role="status">
                  <p>
                    No email backend is connected in this local build yet (ready for Netlify
                    Forms once deployed or Formspree via <code>VITE_FORMSPREE_ENDPOINT</code>
                    ). Copy your message below and send it directly via LinkedIn.
                  </p>
                  <div className="fallback-actions">
                    <button
                      type="button"
                      className="btn-ghost fallback-btn"
                      onClick={handleCopyMessage}
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copied ? 'Copied!' : 'Copy Message'}</span>
                    </button>
                    <a
                      href={SITE_CONFIG.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary fallback-btn"
                    >
                      <Linkedin size={14} />
                      <span>Message on LinkedIn</span>
                    </a>
                  </div>
                </div>
              )}

              <MagneticWrap>
                <button
                  type="submit"
                  className="btn-primary submit-btn"
                  disabled={status === 'submitting'}
                >
                  <Send size={14} />
                  <span>{status === 'submitting' ? 'Sending...' : 'Prepare Message'}</span>
                </button>
              </MagneticWrap>
            </form>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="footer-mark">{SITE_CONFIG.shortMark}</span>
            <div>
              <p className="footer-name">{SITE_CONFIG.fullName}</p>
              <p className="footer-tagline">{SITE_CONFIG.tagline}</p>
            </div>
          </div>

          <div className="footer-controls">
            <button
              type="button"
              className="footer-btn"
              onClick={() => {
                soundEngine.playTick(540);
                onReplayIntro();
              }}
            >
              <RotateCcw size={13} />
              <span>Replay Intro</span>
            </button>
            <button
              type="button"
              className="footer-btn"
              onClick={() => scrollToSection('home')}
              aria-label="Back to top"
            >
              <ArrowUp size={13} />
              <span>Top</span>
            </button>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 {SITE_CONFIG.fullName} · Built with React, TypeScript, Three.js &amp; GSAP</span>
          <span>No fabricated metrics, awards, or unverified claims.</span>
        </div>
      </footer>
    </>
  );
}
