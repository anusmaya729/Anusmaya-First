import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
}

const chips = [
  'React Developer', 'Node.js', 'MongoDB', 'REST APIs',
  'UI/UX Design', 'Git & GitHub', 'Responsive Design', 'Problem Solver',
]

const stats = [
  { num: '2+', label: 'Years Exp.' },
  { num: '15+', label: 'Projects' },
  { num: '5★', label: 'Reviews' },
]

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <section id="about" className="section about" ref={ref}>
      <div className="container">
        <div className="about-grid">
          {/* Image side */}
          <motion.div
            className="about-image-wrapper"
            variants={fadeLeft}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
          >
            <div className="about-image-ring" />
            <div className="about-avatar">
              🧑‍💻
              <div className="about-badge">✦ Open to Work</div>
            </div>
          </motion.div>

          {/* Content side */}
          <motion.div
            className="about-content"
            variants={stagger}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
          >
            <motion.span className="section-tag" variants={fadeRight}>
              ✦ About Me
            </motion.span>

            <motion.h2 className="section-title" variants={fadeRight}>
              Passionate about{' '}
              <span className="gradient-text">building great</span> things
            </motion.h2>

            <motion.p className="section-subtitle" style={{ marginBottom: 16 }} variants={fadeRight}>
              I&apos;m a full stack developer with a love for building elegant, performant,
              and user-friendly web applications. I turn complex problems into simple,
              beautiful, and intuitive designs.
            </motion.p>

            <motion.p className="section-subtitle" variants={fadeRight}>
              When I&apos;m not coding, I&apos;m exploring new technologies, contributing to
              open-source, or working on side projects. I believe in continuous
              learning and clean, maintainable code.
            </motion.p>

            <motion.div className="section-divider" variants={fadeRight} />

            <motion.div className="about-chips" variants={stagger}>
              {chips.map(chip => (
                <motion.span
                  key={chip}
                  className="chip"
                  variants={{ hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1 } }}
                >
                  {chip}
                </motion.span>
              ))}
            </motion.div>

            <motion.div className="about-stats" variants={stagger}>
              {stats.map(s => (
                <motion.div
                  key={s.label}
                  className="glass-card about-stat-card"
                  variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                >
                  <div className="about-stat-num gradient-text">{s.num}</div>
                  <div className="about-stat-text">{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
