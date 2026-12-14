
import { ArrowUpRight, Code2, Lightbulb, Rocket } from 'lucide-react';
import { motion } from 'motion/react';

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation First',
    description:
      'We explore new ideas and technologies to create better digital solutions.',
  },
  {
    icon: Code2,
    title: 'Built With Purpose',
    description:
      'Every project is designed around real needs, practical functionality and quality.',
  },
  {
    icon: Rocket,
    title: 'Always Evolving',
    description:
      'We continuously improve, learn and push the boundaries of what technology can do.',
  },
];

export default function About() {
  return (
    <section className="about section-padding" id="about">
      <div className="container">

        <div className="about-header">
          <div>
            <span className="section-label">01 / ABOUT COGENCYTECH</span>
            <h2>
              Technology with
              <br />
              <span className="gradient-text">a purpose.</span>
            </h2>
          </div>

          <p>
            We believe technology should do more than simply exist.
            It should solve problems, unlock opportunities and
            create meaningful experiences.
          </p>
        </div>

        <div className="about-content">

          <motion.div
            className="about-main-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="about-card-number">COGENCYTECH / 001</span>

            <div className="about-symbol">CT.</div>

            <h3>
              Turning ideas into
              <span className="gradient-text"> reality.</span>
            </h3>

            <p>
              From business software and digital platforms to
              interactive gaming experiences, we develop
              technology that helps ideas become reality.
            </p>

            <a href="#services" className="about-link">
              Discover what we do <ArrowUpRight size={18} />
            </a>
          </motion.div>

          <div className="about-values">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  className="about-value-card"
                  key={value.title}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                >
                  <div className="about-icon">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}


