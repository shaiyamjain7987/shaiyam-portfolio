import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Github,
  Layers,
  Terminal,
} from 'lucide-react';
import { flagshipRagProject, projects } from '../data/resumeData';
import { GlowCard, SectionReveal } from './MotionPrimitives';

const categories = ['All', 'AI & Retrieval', 'Real-Time Systems', 'Full-Stack & Cloud'];

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lensMode, setLensMode] = useState('engineering');
  const [showRagSpec, setShowRagSpec] = useState(false);

  const visibleProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionReveal className="section-header-split">
          <div>
            <div className="section-index">03 // SYSTEMS</div>
            <h2 className="section-title">
              Flagship <em>RAG, Search</em> &amp; Live Builds
            </h2>
          </div>
        </SectionReveal>

        <SectionReveal>
          <article className="flagship-card glow-card beam-frame">
            <div className="flagship-top-bar">
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  color: 'var(--signal)',
                  fontWeight: 600,
                }}
              >
                <Layers size={14} />
                HYBRID RAG + LLM EVALS
              </span>
              <span className="tag tag-amber">{flagshipRagProject.status}</span>
            </div>

            <div className="flagship-body">
              <div>
                <h3 className="flagship-title">{flagshipRagProject.name}</h3>
                <div className="flagship-subtitle">{flagshipRagProject.subtitle}</div>
                <p className="flagship-desc">{flagshipRagProject.description}</p>

                <div className="tag-row" style={{ marginBottom: 18 }}>
                  {flagshipRagProject.targetStack.map((item) => (
                    <span key={item} className="tag tag-signal">
                      {item}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button
                    type="button"
                    className="btn btn-signal btn-sm"
                    onClick={() => setShowRagSpec((prev) => !prev)}
                  >
                    <Terminal size={14} />
                    <span>{showRagSpec ? 'Hide Pipeline' : 'Pipeline Spec'}</span>
                    {showRagSpec ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                  <a
                    href={flagshipRagProject.repoLink}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <Github size={14} />
                    <span>GitHub</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>

              <div className="flagship-spec-panel">
                <div className="flagship-eval-grid" style={{ marginBottom: 0 }}>
                  {flagshipRagProject.specs.map((spec) => (
                    <div key={spec.label} className="eval-box">
                      <div className="eval-box-label">{spec.label}</div>
                      <div className="eval-box-val">{spec.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {showRagSpec && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ overflow: 'hidden' }}
                >
                  <div className="blueprint-drawer">
                    <div className="blueprint-heading">Pipeline Stages</div>
                    <ul className="blueprint-list">
                      {flagshipRagProject.buildChecklist.map((step, i) => (
                        <li key={step}>
                          <span
                            style={{
                              color: 'var(--signal)',
                              fontFamily: 'var(--font-mono)',
                              fontWeight: 600,
                            }}
                          >
                            0{i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </article>
        </SectionReveal>

        <div className="filter-bar">
          <div className="filter-pills" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`filter-pill ${active ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {active && (
                    <motion.span
                      layoutId="projectCategoryPill"
                      className="filter-pill-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="filter-pills" aria-label="Perspective toggle">
            {[
              { id: 'engineering', label: 'Architecture' },
              { id: 'business', label: 'Impact' },
            ].map((lens) => {
              const active = lensMode === lens.id;
              return (
                <button
                  key={lens.id}
                  type="button"
                  className={`filter-pill ${active ? 'active' : ''}`}
                  onClick={() => setLensMode(lens.id)}
                >
                  {active && (
                    <motion.span
                      layoutId="projectLensPill"
                      className="filter-pill-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {lens.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: 'flex' }}
              >
                <GlowCard className="project-card" style={{ width: '100%' }}>
                  <div>
                    <div className="project-top">
                      <div>
                        <h3 className="project-title">{project.name}</h3>
                        <div className="project-subtitle">{project.subtitle}</div>
                      </div>
                      <span className="tag tag-signal">{project.metric}</span>
                    </div>

                    <p className="project-desc">{project.description}</p>

                    <div className="project-lens">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={lensMode}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.16 }}
                        >
                          <strong>
                            {lensMode === 'engineering' ? 'Architecture' : 'Impact'}
                          </strong>
                          <span>
                            {lensMode === 'engineering'
                              ? project.architectureNote
                              : project.businessValue}
                          </span>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  <div>
                    <div className="tag-row" style={{ marginBottom: 14 }}>
                      {project.stack.map((item) => (
                        <span key={item} className="tag">
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="project-links">
                      <span className="tag tag-live">{project.deploymentBadge}</span>
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="repo-link"
                        whileHover={{ x: 2 }}
                      >
                        <Github size={14} />
                        <span>Source</span>
                        <ExternalLink size={12} />
                      </motion.a>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
