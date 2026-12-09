import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../data/resumeData';

const navItems = [
  { id: 'overview', idx: '01', label: 'Overview', href: '#overview' },
  { id: 'experience', idx: '02', label: 'Experience', href: '#experience' },
  { id: 'projects', idx: '03', label: 'Systems', href: '#projects' },
  { id: 'skills', idx: '04', label: 'Stack', href: '#skills' },
  { id: 'credentials', idx: '05', label: 'Honors', href: '#credentials' },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('overview');

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      className="navbar"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container navbar-inner">
        <motion.a
          href="#top"
          className="brand"
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="brand-mark">{profile.initials}</span>
          <span>SHAIYAM_JAIN</span>
        </motion.a>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isCurrent = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`nav-link ${isCurrent ? 'is-current' : ''}`}
              >
                {isCurrent && (
                  <motion.span
                    layoutId="activeNavPill"
                    className="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="nav-link-idx">{item.idx}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <motion.a
            href={profile.resumeUrl}
            download="Shaiyam_Jain_Resume.pdf"
            className="theme-switch nav-cta-desktop"
            whileTap={{ scale: 0.95 }}
            title="Download Resume PDF"
          >
            <Download size={13} style={{ color: 'var(--signal)' }} />
            <span>RESUME</span>
          </motion.a>

          <motion.button
            type="button"
            className="theme-switch"
            onClick={onToggleTheme}
            whileTap={{ scale: 0.95 }}
            aria-label={`Switch to ${theme === 'dark' ? 'paper light' : 'carbon dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            <span>{theme === 'dark' ? 'PAPER' : 'CARBON'}</span>
          </motion.button>

          <motion.a
            href="#contact"
            className="btn btn-signal btn-sm nav-cta-desktop"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
          >
            Contact
            <ArrowUpRight size={14} />
          </motion.a>

          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-drawer"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            style={{ overflow: 'hidden' }}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                <span className="nav-link-idx">{item.idx}</span>
                <span>{item.label}</span>
              </a>
            ))}
            <a
              href={profile.resumeUrl}
              download="Shaiyam_Jain_Resume.pdf"
              className="btn btn-outline btn-sm"
              onClick={() => setMenuOpen(false)}
            >
              <Download size={14} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="btn btn-signal btn-sm"
              onClick={() => setMenuOpen(false)}
            >
              Contact
              <ArrowUpRight size={14} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
