import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
}

export default function Education() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <section id="education" className="section education" ref={ref}>
      <div className="container">
        <motion.div
          className="education-header"
          variants={stagger}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
        >
          <motion.span className="section-tag" variants={fadeUp}>
            🎓 Education
          </motion.span>
          <motion.h2 className="section-title" variants={fadeUp}>
            Currently a <span className="gradient-text">Student</span>
          </motion.h2>
          <motion.p className="section-subtitle" variants={fadeUp}>
            Pursuing my passion for technology and cybersecurity through formal education.
          </motion.p>
          <motion.div className="section-divider" variants={fadeUp} />
        </motion.div>

        <motion.div
          className="edu-card-wrapper"
          variants={stagger}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
        >
          <motion.div className="edu-card glass-card" variants={fadeUp}>
            {/* Decorative orb */}
            <div className="edu-orb" />

            <div className="edu-card-inner">
              {/* Icon */}
              <div className="edu-icon-wrap">
                <span className="edu-icon">🏛️</span>
                <div className="edu-icon-ring" />
              </div>

              {/* Details */}
              <div className="edu-details">
                <div className="edu-status-badge">
                  <span className="edu-status-dot" />
                  Currently Enrolled
                </div>

                <h3 className="edu-college">Kristu Jayanti University</h3>

                <div className="edu-course-row">
                  <span className="edu-course-label">Course</span>
                  <span className="edu-course gradient-text-pink">BCA – Cyber Security</span>
                </div>

                <div className="edu-meta">
                  <div className="edu-meta-chip">
                    <span>📍</span> Bangalore, Karnataka
                  </div>
                  <div className="edu-meta-chip">
                    <span>🔐</span> Cyber Security Specialisation
                  </div>
                  <div className="edu-meta-chip">
                    <span>🎓</span> Undergraduate
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
