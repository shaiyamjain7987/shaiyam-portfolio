import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { experiences } from '../data/resumeData';
import { GlowCard, SectionReveal, staggerParent } from './MotionPrimitives';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionReveal className="section-header-split">
          <div>
            <div className="section-index">02 // EXPERIENCE</div>
            <h2 className="section-title">
              Applied AI &amp; <em>Systems</em> Internships
            </h2>
          </div>
        </SectionReveal>

        <motion.div
          className="ledger-list"
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {experiences.map((exp) => (
            <GlowCard key={exp.id} className="ledger-row">
              <div className="ledger-meta">
                <span className="ledger-period">{exp.period}</span>
                <div className="ledger-org">{exp.organization}</div>
                <div className="ledger-unit">{exp.unit}</div>
                <div className="ledger-loc">
                  <MapPin size={12} />
                  <span>{exp.location}</span>
                </div>
              </div>

              <div className="ledger-body">
                <div className="ledger-head">
                  <h3 className="ledger-role">{exp.role}</h3>
                  <span className="tag tag-live">{exp.impactTag}</span>
                </div>

                <ul className="ledger-bullets">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="tag-row">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </GlowCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
