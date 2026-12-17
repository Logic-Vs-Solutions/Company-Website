
import {
  Code2,
  Globe,
  Gamepad2,
  ArrowUpRight,
  Check,
  Cpu,
  Layers3,
  Sparkles,
} from 'lucide-react';

import { motion } from 'motion/react';

const services = [
  {
    number: '01',
    icon: Code2,
    tag: 'ENGINEERING DIGITAL SOLUTIONS',
    title: 'Software Development',
    description:
      'We engineer powerful, scalable software that solves real-world problems, streamlines operations and creates new possibilities for businesses.',
    features: [
      'Custom business software',
      'Management platforms',
      'Web applications',
      'System integration',
      'Database solutions',
    ],
    link: '#contact',
  },
  {
    number: '02',
    icon: Globe,
    tag: 'BUILDING DIGITAL PRESENCE',
    title: 'Web Development',
    description:
      'We create sophisticated digital experiences that strengthen brands, connect businesses with customers and establish a powerful online presence.',
    features: [
      'Professional business websites',
      'E-commerce platforms',
      'Web applications',
      'Website maintenance',
      'Web hosting solutions',
    ],
    link: '#contact',
  },
  {
    number: '03',
    icon: Gamepad2,
    tag: 'CREATING INTERACTIVE WORLDS',
    title: 'Game Development',
    description:
      'We bring creative ideas to life through immersive gaming experiences, intelligent mechanics and interactive digital environments.',
    features: [
      'PC game development',
      'Mobile game development',
      'Game mechanics',
      'Interactive experiences',
      'Game prototyping',
    ],
    link: '#contact',
  },
];

export default function Services() {
  return (
    <section className="services section-padding" id="services">
      <div className="container">

        <motion.div
          className="services-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="services-heading">
            <span className="section-label">
              <span className="services-label-line" />
              02 / WHAT WE DO
            </span>

            <h2>
              Engineering
              <br />
              <span className="gradient-text">possibilities.</span>
            </h2>
          </div>

          <div className="services-intro">
            <div className="services-intro-icon">
              <Sparkles size={20} />
            </div>

            <p>
              We combine creativity, engineering and innovation
              to develop intelligent digital solutions that
              help businesses grow and ideas become reality.
            </p>
          </div>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                className="service-card"
                key={service.number}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
              >
                <div className="service-card-top">
                  <div className="service-icon">
                    <Icon size={28} strokeWidth={1.7} />
                  </div>

                  <span className="service-number">
                    / {service.number}
                  </span>
                </div>

                <span className="service-tag">
                  {service.tag}
                </span>

                <h3>{service.title}</h3>

                <p className="service-description">
                  {service.description}
                </p>

                <div className="service-divider" />

                <div className="service-features-heading">
                  WHAT WE OFFER
                </div>

                <ul className="service-features">
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <span className="service-check">
                        <Check size={13} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a href={service.link} className="service-link">
                  Discuss a project
                  <ArrowUpRight size={18} />
                </a>

                <div className="service-card-glow" />
                <div className="service-card-decoration">
                  <Layers3 size={150} strokeWidth={0.5} />
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="services-bottom-note"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Cpu size={19} />
          <span>
            ONE TECHNOLOGY PARTNER. MULTIPLE POSSIBILITIES.
          </span>
        </motion.div>

      </div>
    </section>
  );
}
