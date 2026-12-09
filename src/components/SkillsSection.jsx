import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { skillGroups } from '../data/resumeData';
import { GlowCard, SectionReveal } from './MotionPrimitives';

export default function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState('All');

  const visibleGroups =
    activeGroup === 'All'
      ? skillGroups
      : skillGroups.filter((group) => group.category === activeGroup);

  const filterNames = ['All', ...skillGroups.map((g) => g.category)];

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionReveal className="section-header-split">
          <div>
            <div className="section-index">04 // STACK</div>
            <h2 className="section-title">
              AI, <em>Retrieval</em> &amp; Cloud Stack
            </h2>
          </div>
        </SectionReveal>

        <div className="filter-pills" style={{ marginBottom: 22 }}>
          {filterNames.map((name) => {
            const active = activeGroup === name;
            return (
              <button
                key={name}
                type="button"
                className={`filter-pill ${active ? 'active' : ''}`}
                onClick={() => setActiveGroup(name)}
              >
                {active && (
                  <motion.span
                    layoutId="skillDomainPill"
                    className="filter-pill-bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {name === 'All' ? `All (${skillGroups.length})` : name}
              </button>
            );
          })}
        </div>

        <motion.div layout className="skills-grid">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.div
                key={group.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <GlowCard className="skill-card" style={{ height: '100%' }}>
                  <div className="skill-card-head">
                    <h3 className="skill-card-title">{group.category}</h3>
                    <span className="skill-count">[{group.skills.length}]</span>
                  </div>
                  <div className="tag-row">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`tag tag-${group.badgeType || 'signal'}`}
                      >
                        {skill}
                      </span>
                    ))}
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
