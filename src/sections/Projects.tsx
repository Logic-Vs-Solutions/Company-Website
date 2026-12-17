
import {
  ArrowUpRight,
  Code2,
  MessageCircle,
  Gamepad2,
} from 'lucide-react';

import { motion } from 'motion/react';

const projects = [
  {
    number: '01',
    category: 'BUSINESS SOFTWARE',
    title: "Shelly's Salon Studio",
    description: 'An integrated website, booking and management platform.',
    technologies: ['React', 'TypeScript', 'Firebase'],
    status: 'In Development',
    icon: Code2,
    className: 'project-salon',
  },
  {
    number: '02',
    category: 'COMMUNICATION TECHNOLOGY',
    title: 'Offline Messenger',
    description: 'A local-network messaging experience built for offline communication.',
    technologies: ['React', 'TypeScript', 'Socket.IO'],
    status: 'Prototype',
    icon: MessageCircle,
    className: 'project-messenger',
  },
  {
    number: '03',
    category: 'GAME DEVELOPMENT',
    title: 'South African Survival',
    description: 'An open-world survival experience inspired by South Africa.',
    technologies: ['Unity 6', 'C#', 'URP'],
    status: 'In Development',
    icon: Gamepad2,
    className: 'project-survival',
  },
];

export default function Projects() {
  return (
    <section className="projects section-padding" id="projects">
      <div className="container">

        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <span className="section-label">
              <span className="projects-label-line" />
              03 / SELECTED WORK
            </span>

            <h2>
              Built to
              <br />
              <span className="gradient-text">make an impact.</span>
            </h2>
          </div>

          <p>
            A selection of digital products and experiences
            being engineered at CogencyTech.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.number}
                className={`project-card ${project.className}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
              >
                <div className="project-visual">

                  <div className="project-visual-top">
                    <span>PROJECT / {project.number}</span>
                    <span className="project-visual-dot" />
                  </div>

                  <div className="project-visual-pattern">
                    <div className="project-pattern-circle circle-one" />
                    <div className="project-pattern-circle circle-two" />
                    <div className="project-pattern-circle circle-three" />
                  </div>

                  <div className="project-visual-icon">
                    <Icon size={66} strokeWidth={1.2} />
                  </div>

                  <span className="project-visual-category">
                    {project.category}
                  </span>
                </div>

                <div className="project-details">

                  <div className="project-status">
                    <span className="status-dot" />
                    {project.status}
                  </div>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="project-footer">
                    <span>COGENCYTECH / {project.number}</span>
                    <ArrowUpRight size={19} />
                  </div>

                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="projects-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span>ENGINEERING WHAT COMES NEXT.</span>
          <ArrowUpRight size={18} />
        </motion.div>

      </div>
    </section>
  );
}
