
import {
  Code2,
  Globe,
  Gamepad2,
  ArrowUpRight,
  Check
} from 'lucide-react';

import { motion } from 'motion/react';

const services = [
  {
    number: '01',
    icon: Code2,
    title: 'Software Development',
    description:
      'Powerful, scalable software solutions designed to solve real-world problems and improve how businesses operate.',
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
    title: 'Web Development',
    description:
      'Modern, responsive digital experiences that help businesses establish their online presence and reach more customers.',
    features: [
      'Business websites',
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
    title: 'Game Development',
    description:
      'Interactive gaming experiences built around creativity, technology and engaging gameplay.',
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

        <div className="services-header">
          <div>
            <span className="section-label">
              02 / WHAT WE DO
            </span>

            <h2>
              Technology built
              <br />
              for <span className="gradient-text">possibility.</span>
            </h2>
          </div>

          <p>
            We combine creativity, engineering and innovation
            to develop digital solutions that make a difference.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                className="service-card"
                key={service.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
              >
                <div className="service-card-top">
                  <div className="service-icon">
                    <Icon size={27} />
                  </div>

                  <span className="service-number">
                    / {service.number}
                  </span>
                </div>

                <h3>{service.title}</h3>

                <p className="service-description">
                  {service.description}
                </p>

                <div className="service-divider" />

                <ul className="service-features">
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <Check size={15} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a href={service.link} className="service-link">
                  Discuss a project
                  <ArrowUpRight size={18} />
                </a>

              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}


