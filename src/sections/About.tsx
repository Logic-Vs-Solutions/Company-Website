
import {
  ArrowUpRight,
  Code2,
  Lightbulb,
  Rocket,
  Target,
  Sparkles,
} from 'lucide-react';

import { motion } from 'motion/react';

const values = [
  {
    icon: Lightbulb,
    number: '01',
    title: 'Innovation First',
    description:
      'We explore emerging ideas and technologies to create smarter, more powerful digital solutions.',
  },
  {
    icon: Code2,
    number: '02',
    title: 'Built With Purpose',
    description:
      'Every solution is engineered around real needs, practical functionality and exceptional quality.',
  },
  {
    icon: Rocket,
    number: '03',
    title: 'Always Evolving',
    description:
      'We continuously learn, adapt and push boundaries to keep moving technology forward.',
  },
];

export default function About() {
  return (
    <section className="about section-padding" id="about">
      <div className="container">

        <motion.div
          className="about-header"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-heading">
            <span className="section-label">
              <span className="about-label-line" />
              01 / ABOUT COGENCYTECH
            </span>

            <h2>
              We engineer
              <br />
              <span className="gradient-text">what comes next.</span>
            </h2>
          </div>

          <div className="about-intro">
            <div className="about-intro-icon">
              <Sparkles size={20} />
            </div>

            <p>
              Technology should do more than simply exist.
              It should solve meaningful problems, unlock
              opportunities and create experiences that
              move the world forward.
            </p>
          </div>
        </motion.div>

        <div className="about-content">

          <motion.div
            className="about-main-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="about-card-top">
              <span className="about-card-number">
                COGENCYTECH / 001
              </span>

              <Target size={22} />
            </div>

            <div className="about-symbol">
              CT<span>.</span>
            </div>

            <div className="about-main-text">
              <span className="about-mini-label">
                IDEAS INTO POSSIBILITY
              </span>

              <h3>
                Turning ideas
                <br />
                into <span className="gradient-text">reality.</span>
              </h3>

              <p>
                From custom business software and digital platforms
                to websites and interactive gaming experiences,
                we develop technology that transforms ambitious
                ideas into practical solutions.
              </p>

              <a href="#services" className="about-link">
                Discover what we do
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="about-card-decoration">
              <div className="about-decoration-ring ring-one" />
              <div className="about-decoration-ring ring-two" />
              <div className="about-decoration-ring ring-three" />
            </div>
          </motion.div>

          <div className="about-values">
            <div className="about-values-heading">
              <span>OUR PRINCIPLES</span>
              <span className="about-values-line" />
            </div>

            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  className="about-value-card"
                  key={value.title}
                  initial={{ opacity: 0, x: 35 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                >
                  <div className="about-value-number">
                    {value.number}
                  </div>

                  <div className="about-icon">
                    <Icon size={22} />
                  </div>

                  <div className="about-value-text">
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </div>

                  <ArrowUpRight
                    className="about-value-arrow"
                    size={18}
                  />
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
