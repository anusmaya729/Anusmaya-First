import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const skills = [
  { name: 'HTML & CSS', icon: '🌐', level: 95, color: 'rgba(227,76,38,0.15)', label: 'Expert' },
  { name: 'JavaScript', icon: '⚡', level: 85, color: 'rgba(247,223,30,0.12)', label: 'Advanced' },
  { name: 'React.js', icon: '⚛️', level: 88, color: 'rgba(97,218,251,0.12)', label: 'Advanced' },
  { name: 'Node.js', icon: '🟢', level: 80, color: 'rgba(104,160,99,0.15)', label: 'Advanced' },
  { name: 'MongoDB', icon: '🍃', level: 75, color: 'rgba(77,179,61,0.12)', label: 'Proficient' },
  { name: 'Express.js', icon: '🚀', level: 78, color: 'rgba(200,200,200,0.08)', label: 'Proficient' },
  { name: 'Python', icon: '🐍', level: 65, color: 'rgba(55,118,171,0.15)', label: 'Intermediate' },
  { name: 'Git & GitHub', icon: '🗂️', level: 85, color: 'rgba(240,80,51,0.12)', label: 'Advanced' },
]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
}

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="skills" className="section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">✦ My Skills</span>
          <h2 className="section-title">
            Technologies I{' '}
            <span className="gradient-text">work with</span>
          </h2>
          <p className="section-subtitle">
            My core tech stack — tools I use daily to build robust, scalable, and beautiful web applications.
          </p>
          <div className="section-divider" />
        </motion.div>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              className="glass-card skill-card"
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
            >
              <div className="skill-card-top">
                <div className="skill-icon-wrap" style={{ background: skill.color }}>
                  {skill.icon}
                </div>
                <span className="skill-level-text">{skill.label}</span>
              </div>

              <div className="skill-name">{skill.name}</div>

              <div className="skill-bar-track">
                <motion.div
                  className="skill-bar-fill"
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
