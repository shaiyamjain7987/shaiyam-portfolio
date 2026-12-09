import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Code2, Copy, Download, ExternalLink, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { profile } from '../data/resumeData';
import { SectionReveal } from './MotionPrimitives';

export default function ContactFooter() {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <section id="contact" className="section" style={{ paddingBottom: 24 }}>
      <div className="container">
        <SectionReveal>
          <div className="contact-banner glow-card">
            <div>
              <div className="section-index" style={{ marginBottom: 8 }}>
                06 // CONTACT
              </div>
              <h2 className="section-title" style={{ marginBottom: 10 }}>
                Let&apos;s Ship <em>Intelligent</em> Systems
              </h2>
              <p className="section-subtitle" style={{ marginTop: 0 }}>
                Open to Software Engineer &amp; Applied AI roles.
              </p>
              <div className="hero-cta" style={{ marginTop: 20, marginBottom: 0 }}>
                <motion.a
                  href={`mailto:${profile.email}`}
                  className="btn btn-signal"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Mail size={15} />
                  Email
                </motion.a>
                <motion.a
                  href={profile.resumeUrl}
                  download="Shaiyam_Jain_Resume.pdf"
                  className="btn btn-outline"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Download size={15} />
                  Resume PDF
                </motion.a>
                <motion.a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Linkedin size={15} />
                  LinkedIn
                </motion.a>
              </div>
            </div>

            <div className="contact-actions">
              <div className="contact-row">
                <div className="contact-row-left">
                  <Mail size={15} style={{ color: 'var(--signal)', flexShrink: 0 }} />
                  <span>{profile.email}</span>
                </div>
                <motion.button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy('email', profile.email)}
                  whileTap={{ scale: 0.94 }}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copiedKey === 'email' ? 'check' : 'copy'}
                      initial={{ scale: 0.75, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.75, opacity: 0 }}
                      transition={{ duration: 0.14 }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                    >
                      {copiedKey === 'email' ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copiedKey === 'email' ? 'COPIED' : 'COPY'}</span>
                    </motion.span>
                  </AnimatePresence>
                </motion.button>
              </div>

              <div className="contact-row">
                <div className="contact-row-left">
                  <Phone size={15} style={{ color: 'var(--live)', flexShrink: 0 }} />
                  <span>{profile.phone}</span>
                </div>
                <motion.button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy('phone', profile.phone)}
                  whileTap={{ scale: 0.94 }}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copiedKey === 'phone' ? 'check' : 'copy'}
                      initial={{ scale: 0.75, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.75, opacity: 0 }}
                      transition={{ duration: 0.14 }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                    >
                      {copiedKey === 'phone' ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copiedKey === 'phone' ? 'COPIED' : 'COPY'}</span>
                    </motion.span>
                  </AnimatePresence>
                </motion.button>
              </div>

              <motion.a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="contact-row"
                whileHover={{ x: 2 }}
              >
                <div className="contact-row-left">
                  <Github size={15} style={{ color: 'var(--ink)', flexShrink: 0 }} />
                  <span>github.com/shaiyamjain7987</span>
                </div>
                <ExternalLink size={14} style={{ color: 'var(--ink-muted)' }} />
              </motion.a>

              <motion.a
                href={profile.leetcode}
                target="_blank"
                rel="noreferrer"
                className="contact-row"
                whileHover={{ x: 2 }}
              >
                <div className="contact-row-left">
                  <Code2 size={15} style={{ color: 'var(--amber)', flexShrink: 0 }} />
                  <span>leetcode.com/u/shaiyamjain7987</span>
                </div>
                <ExternalLink size={14} style={{ color: 'var(--ink-muted)' }} />
              </motion.a>
            </div>
          </div>
        </SectionReveal>

        <footer className="footer">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>CARBON &amp; PAPER // REV 2026</span>
        </footer>
      </div>
    </section>
  );
}
