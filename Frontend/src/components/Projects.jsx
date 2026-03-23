import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured online store with product management, cart, authentication, and Stripe payments. Built for performance and scalability.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    emoji: '🛍️',
    gradient: 'linear-gradient(135deg, #1a1a35 0%, #2d1b69 100%)',
    demo: '#',
    github: '#',
  },
  {
    title: 'Task Manager Pro',
    description: 'A collaborative task management app with real-time updates, drag-and-drop boards, and team workspace features.',
    tags: ['React', 'Firebase', 'Tailwind', 'DnD'],
    emoji: '✅',
    gradient: 'linear-gradient(135deg, #0a1628 0%, #0e3460 100%)',
    demo: '#',
    github: '#',
  },
  {
    title: 'Weather Dashboard',
    description: 'Beautiful weather app with 7-day forecasts, interactive maps, and location-based data from the OpenWeather API.',
    tags: ['JavaScript', 'APIs', 'Leaflet.js', 'CSS'],
    emoji: '🌤️',
    gradient: 'linear-gradient(135deg, #0d1a1a 0%, #0a3333 100%)',
    demo: '#',
    github: '#',
  },
]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="projects" className="section projects" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">✦ My Work</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            A selection of projects I&apos;ve built — each solving a real problem with clean code and great UX.
          </p>
          <div className="section-divider" />
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              className="glass-card project-card"
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
            >
              <div className="project-image">
                <div
                  className="project-image-bg"
                  style={{ background: project.gradient }}
                >
                  <span style={{ fontSize: '5rem' }}>{project.emoji}</span>
                </div>
                <div className="project-image-overlay">
                  <div className="project-links">
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn"
                    >
                      Live Demo ↗
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn"
                    >
                      GitHub ↗
                    </a>
                  </div>
                </div>
              </div>

              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
