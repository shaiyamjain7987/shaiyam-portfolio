import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Code2, Download, Github, Linkedin, Mail, Phone, Terminal } from 'lucide-react';
import {
  impactMetrics,
  profile,
  ragPipelineStages,
  ragSimulatorPresets,
} from '../data/resumeData';
import { AnimatedMetricValue, fadeUpItem, staggerParent } from './MotionPrimitives';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);
  const [simIndex, setSimIndex] = useState(0);

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2800);

    const stageTimer = setInterval(() => {
      setStageIndex((prev) => (prev + 1) % ragPipelineStages.length);
    }, 1800);

    return () => {
      clearInterval(roleTimer);
      clearInterval(stageTimer);
    };
  }, []);

  const activeSim = ragSimulatorPresets[simIndex];

  const handleSelectSim = (idx) => {
    setSimIndex(idx);
    setStageIndex(ragSimulatorPresets[idx].stage);
  };

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-top-strip">
          <div className="status-badge">
            <span className="status-dot" />
            <span>{profile.availability}</span>
          </div>
          <span>{profile.location}</span>
          <span>B.TECH CSE // IBM CLOUD</span>
        </div>

        <div className="hero-grid">
          <motion.div variants={staggerParent} initial="hidden" animate="visible">
            <motion.h1 variants={fadeUpItem} className="hero-title">
              {profile.headlinePrefix}{' '}
              <span className="serif-underline-wrap">
                <em>{profile.headlineItalic}</em>
                <svg
                  className="serif-underline-svg"
                  viewBox="0 0 260 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M2 8.5C68 3 168 2.5 258 7.5"
                    stroke="var(--signal)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
              </span>
              <br />
              {profile.headlineSuffix}
            </motion.h1>

            <motion.div variants={fadeUpItem} className="live-role-bar" aria-live="polite">
              <span className="live-role-prefix">$ role:</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={profile.roles[roleIndex]}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  {profile.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p variants={fadeUpItem} className="hero-summary">
              {profile.summary}
            </motion.p>

            <motion.div variants={fadeUpItem} className="hero-cta">
              <motion.a
                href="#projects"
                className="btn btn-signal"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Projects
                <ArrowRight size={15} />
              </motion.a>
              <motion.a
                href={profile.resumeUrl}
                download="Shaiyam_Jain_Resume.pdf"
                className="btn btn-outline"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <Download size={15} />
                Download Resume
              </motion.a>
              <motion.a
                href="#contact"
                className="btn btn-outline"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <Mail size={15} />
                Contact
              </motion.a>
            </motion.div>

            <motion.div variants={fadeUpItem} className="hero-links">
              <a href={profile.github} target="_blank" rel="noreferrer" className="hero-link">
                <Github size={15} />
                <span>GitHub</span>
              </a>
              <a href={profile.leetcode} target="_blank" rel="noreferrer" className="hero-link">
                <Code2 size={15} />
                <span>LeetCode</span>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hero-link">
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
              <a href={`tel:${profile.phone}`} className="hero-link">
                <Phone size={14} />
                <span>{profile.phone}</span>
              </a>
            </motion.div>
          </motion.div>

          <motion.aside
            className="spec-sheet glow-card beam-frame"
            aria-label="Engineering Telemetry Spec Sheet"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="spec-sheet-bar">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Terminal size={13} style={{ color: 'var(--signal)' }} />
                TELEMETRY.SPEC
              </span>
              <span>2026.12</span>
            </div>

            <div className="spec-metrics-grid">
              {impactMetrics.map((metric) => (
                <div key={metric.label} className="spec-metric">
                  <div className="spec-metric-val">
                    <AnimatedMetricValue value={metric.value} />
                  </div>
                  <div className="spec-metric-lbl">{metric.label}</div>
                  <p className="spec-metric-ctx">{metric.context}</p>
                </div>
              ))}
            </div>

            <div className="pipeline-strip">
              <div className="pipeline-label">
                <span>RAG Loop</span>
                <span style={{ color: 'var(--signal)' }}>
                  {ragPipelineStages[stageIndex].detail}
                </span>
              </div>
              <div className="pipeline-nodes">
                {ragPipelineStages.map((stage, idx) => (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setStageIndex(idx)}
                    className={`pipeline-node ${idx === stageIndex ? 'is-active' : ''}`}
                  >
                    {stage.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rag-sim-box">
              <div className="rag-sim-tabs">
                {ragSimulatorPresets.map((preset, idx) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectSim(idx)}
                    className={`rag-sim-tab ${idx === simIndex ? 'is-active' : ''}`}
                  >
                    {preset.tab}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSim.id}
                  className="rag-sim-output"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--ink)',
                      marginBottom: 4,
                    }}
                  >
                    &gt; {activeSim.query}
                  </div>
                  <div>{activeSim.answer}</div>
                  <div className="rag-sim-meta">
                    <span>{activeSim.metaLeft}</span>
                    <span>{activeSim.metaRight}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
