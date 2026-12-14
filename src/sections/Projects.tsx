
import {
  ArrowUpRight,
  Code2,
  MessageCircle,
  Gamepad2,
  ExternalLink
} from 'lucide-react';

import { motion } from 'motion/react';

const projects = [
  {
    number: '01',
    category: 'BUSINESS SOFTWARE',
    title: "Shelly's Salon Studio",
    description:
      'A complete digital solution combining a professional salon website, customer booking experience and salon management platform.',
    technologies: ['React', 'TypeScript', 'Firebase'],
    status: 'In Development',
    icon: Code2,
    className: 'project-salon',
  },
  {
    number: '02',
    category: 'COMMUNICATION TECHNOLOGY',
    title: 'Offline Messenger',
    description:
      'An offline-first messaging application designed to enable communication over local networks, with a vision for broader connectivity.',
    technologies: ['React', 'TypeScript', 'Socket.IO'],
    status: 'Prototype',
    icon: MessageCircle,
    className: 'project-messenger',
  },
  {
    number: '03',
    category: 'GAME DEVELOPMENT',
    title: 'South African Survival',
    description:
      'An open-world survival game inspired by South Africa, featuring exploration, survival mechanics, vehicles and a zombie apocalypse.',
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

        <div className="projects-header">
          <div>
            <span className="section-label">
              03 / SELECTED WORK
            </span>

            <h2>
              Ideas into
              <br />
              <span className="gradient-text">reality.</span>
            </h2>
          </div>

          <p>
            A look at the digital products, platforms and
            experiences we're building at CogencyTech.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.number}
                className={`project-card ${project.className}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
              >
                <div className="project-visual">
                  <span className="project-visual-number">
                    PROJECT / {project.number}
                  </span>

                  <div className="project-visual-icon">
                    <Icon size={65} strokeWidth={1.2} />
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
                    <span>COGENCYTECH PROJECT</span>
                    <ArrowUpRight size={19} />
                  </div>

                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="projects-bottom">
          <span>MORE INNOVATIONS ARE IN THE WORKS.</span>
          <ExternalLink size={17} />
        </div>

      </div>
    </section>
  );
}

