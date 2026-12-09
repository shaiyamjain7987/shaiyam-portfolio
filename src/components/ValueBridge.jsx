import { motion } from 'framer-motion';
import { valuePillars } from '../data/resumeData';
import { SectionReveal, fadeUpItem, staggerParent } from './MotionPrimitives';

const pillarBadge = ['tag-signal', 'tag-live', 'tag-amber'];

export default function ValueBridge() {
  return (
    <section id="overview" className="section">
      <div className="container">
        <SectionReveal className="section-header-split">
          <div>
            <div className="section-index">01 // CAPABILITIES</div>
            <h2 className="section-title">
              Built for <em>Search, Retrieval</em> &amp; Scale
            </h2>
          </div>
        </SectionReveal>

        <motion.div
          className="pillars-grid"
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.14 }}
        >
          {valuePillars.map((pillar, index) => (
            <motion.article
              key={pillar.id}
              variants={fadeUpItem}
              className="pillar-cell glow-card"
            >
              <div>
                <div className="pillar-num">{pillar.num}</div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.description}</p>
              </div>
              <div className="tag-row">
                {pillar.highlights.map((item) => (
                  <span key={item} className={`tag ${pillarBadge[index % 3]}`}>
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
