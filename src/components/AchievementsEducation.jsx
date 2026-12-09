import { motion } from 'framer-motion';
import { Award, GraduationCap, MapPin } from 'lucide-react';
import { achievements, education } from '../data/resumeData';
import { GlowCard, SectionReveal, staggerParent } from './MotionPrimitives';

export default function AchievementsEducation() {
  return (
    <section id="credentials" className="section">
      <div className="container">
        <SectionReveal className="section-header-split">
          <div>
            <div className="section-index">05 // CREDENTIALS</div>
            <h2 className="section-title">
              Honors, <em>Certs</em> &amp; Education
            </h2>
          </div>
        </SectionReveal>

        <div className="credentials-grid">
          <div>
            <h3 className="credentials-heading">
              <Award size={16} style={{ color: 'var(--signal)' }} />
              Achievements &amp; Certs
            </h3>
            <motion.div
              className="achievements-list"
              variants={staggerParent}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {achievements.map((item) => (
                <GlowCard key={item.title} className="achievement-item">
                  <div className="achievement-head">
                    <h4 className="achievement-title">{item.title}</h4>
                    <span className="tag tag-live">{item.tag}</span>
                  </div>
                  <p className="achievement-detail">{item.detail}</p>
                </GlowCard>
              ))}
            </motion.div>
          </div>

          <div>
            <h3 className="credentials-heading">
              <GraduationCap size={16} style={{ color: 'var(--signal)' }} />
              Education
            </h3>
            <motion.div
              className="edu-stack"
              variants={staggerParent}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >
              {education.map((edu) => (
                <GlowCard key={edu.institution} className="edu-card">
                  <div className="edu-period">{edu.period}</div>
                  <h4 className="edu-school">{edu.institution}</h4>
                  <p className="edu-degree">{edu.degree}</p>
                  <div className="edu-footer">
                    <span className="tag tag-signal">{edu.score}</span>
                    <span className="ledger-loc">
                      <MapPin size={12} />
                      <span>{edu.location}</span>
                    </span>
                  </div>
                </GlowCard>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
